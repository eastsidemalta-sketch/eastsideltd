import React, { useRef, useState, useMemo, useCallback } from 'react';
import DOMPurify from 'dompurify';
import { Image, Upload, X, Loader2, GripVertical, ArrowUp, ArrowDown, Eye, Code, Bold, Italic, Heading1, Heading2, Heading3, List, ListOrdered, Quote, Plus, Type } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ContentEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  language?: string;
}

interface ContentBlock {
  type: 'text' | 'image';
  content: string;
  alt?: string;
  url?: string;
}

const ContentEditor: React.FC<ContentEditorProps> = ({
  value,
  onChange,
  placeholder,
  className = '',
  language = 'it'
}) => {
  const { toast } = useToast();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [imageSize, setImageSize] = useState<'small' | 'medium' | 'large' | 'full'>('full');
  const [imageAlign, setImageAlign] = useState<'left' | 'center' | 'right'>('center');
  const [viewMode, setViewMode] = useState<'code' | 'visual'>('visual');
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [editingBlockIndex, setEditingBlockIndex] = useState<number | null>(null);
  const [newBlockContent, setNewBlockContent] = useState<string | null>(null);

  // DOMPurify configuration for safe HTML rendering
  const purifyConfig = useMemo(() => ({
    ALLOWED_TAGS: [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'p', 'br', 'hr',
      'strong', 'b', 'em', 'i', 'u', 's', 'del', 'ins',
      'ul', 'ol', 'li',
      'blockquote', 'pre', 'code',
      'a', 'img',
      'table', 'thead', 'tbody', 'tr', 'th', 'td',
      'div', 'span'
    ],
    ALLOWED_ATTR: ['class', 'href', 'src', 'alt', 'title', 'target', 'rel', 'style'],
    ALLOW_DATA_ATTR: false,
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'form', 'input', 'button'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur']
  }), []);

  // Render content for visual preview (handles both HTML and markdown)
  const renderForVisual = useCallback((text: string) => {
    // Check if content contains HTML tags
    const hasHtml = /<[a-z][\s\S]*>/i.test(text);
    
    let html: string;
    
    if (hasHtml) {
      // Content is HTML - sanitize with DOMPurify
      html = text;
    } else {
      // Content is markdown - convert to HTML
      html = text
        // Headers
        .replace(/^### (.+)$/gm, '<h3 class="text-lg font-semibold mt-3 mb-1">$1</h3>')
        .replace(/^## (.+)$/gm, '<h2 class="text-xl font-semibold mt-3 mb-1">$1</h2>')
        .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mt-3 mb-1">$1</h1>')
        // Bold and Italic
        .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold">$1</strong>')
        .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
        // Lists
        .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
        .replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4 list-decimal">$2</li>')
        // Quotes
        .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-primary pl-4 italic text-muted-foreground">$1</blockquote>')
        // Line breaks for plain text
        .replace(/\n/g, '<br/>');
    }
    
    // Sanitize all HTML with DOMPurify to prevent XSS attacks
    return DOMPurify.sanitize(html, purifyConfig);
  }, [purifyConfig]);

  // Reference to the active visual contentEditable editor
  const visualEditorRef = useRef<HTMLDivElement>(null);

  // Format helper - works in both modes
  const applyFormat = (format: string) => {
    if (viewMode === 'visual') {
      const el = visualEditorRef.current;
      if (!el) return;

      // Use browser commands for basic formatting
      if (format === 'bold') {
        document.execCommand('bold');
      } else if (format === 'italic') {
        document.execCommand('italic');
      } else {
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;
        const range = selection.getRangeAt(0);
        if (!el.contains(range.commonAncestorContainer)) return;

        const wrapper = document.createElement(
          format === 'h1' ? 'h1' : format === 'h2' ? 'h2' : format === 'h3' ? 'h3' : format === 'quote' ? 'blockquote' : 'span'
        );
        if (format === 'ul' || format === 'ol') {
          // For lists, just prefix line (simple approach)
          document.execCommand('insertText', false, format === 'ul' ? '\n- ' : '\n1. ');
        } else {
          try {
            wrapper.appendChild(range.extractContents());
            range.insertNode(wrapper);
            selection.removeAllRanges();
          } catch {
            // no-op
          }
        }
      }

      // Persist HTML back to state
      const html = el.innerHTML;
      if (editingBlockIndex !== null) updateTextBlock(editingBlockIndex, html);
      else if (newBlockContent !== null) setNewBlockContent(html);
      return;
    }

    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentValue = textarea.value;
    const selectedText = currentValue.substring(start, end);

    let newText = '';
    let cursorOffset = 0;

    switch (format) {
      case 'bold':
        newText = `**${selectedText || 'testo'}**`;
        cursorOffset = selectedText ? newText.length : 2;
        break;
      case 'italic':
        newText = `*${selectedText || 'testo'}*`;
        cursorOffset = selectedText ? newText.length : 1;
        break;
      case 'h1':
        newText = `# ${selectedText || 'Titolo'}`;
        cursorOffset = newText.length;
        break;
      case 'h2':
        newText = `## ${selectedText || 'Sottotitolo'}`;
        cursorOffset = newText.length;
        break;
      case 'h3':
        newText = `### ${selectedText || 'Sezione'}`;
        cursorOffset = newText.length;
        break;
      case 'ul':
        newText = `- ${selectedText || 'elemento'}`;
        cursorOffset = newText.length;
        break;
      case 'ol':
        newText = `1. ${selectedText || 'elemento'}`;
        cursorOffset = newText.length;
        break;
      case 'quote':
        newText = `> ${selectedText || 'citazione'}`;
        cursorOffset = newText.length;
        break;
      default:
        return;
    }

    const newValue = currentValue.substring(0, start) + newText + currentValue.substring(end);
    onChange(newValue);

    setTimeout(() => {
      textarea.focus();
      const newPosition = start + cursorOffset;
      textarea.setSelectionRange(newPosition, newPosition);
    }, 0);
  };

  // Parse content into blocks
  const blocks = useMemo((): ContentBlock[] => {
    const result: ContentBlock[] = [];
    const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    let lastIndex = 0;
    let match;

    while ((match = imageRegex.exec(value)) !== null) {
      // Add text before image
      if (match.index > lastIndex) {
        const text = value.slice(lastIndex, match.index).trim();
        if (text) {
          result.push({ type: 'text', content: text });
        }
      }
      // Add image
      result.push({
        type: 'image',
        content: match[0],
        alt: match[1],
        url: match[2]
      });
      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < value.length) {
      const text = value.slice(lastIndex).trim();
      if (text) {
        result.push({ type: 'text', content: text });
      }
    }

    return result;
  }, [value]);

  // Rebuild content from blocks
  const rebuildContent = (newBlocks: ContentBlock[]) => {
    const newContent = newBlocks.map(block => {
      if (block.type === 'image') {
        return `![${block.alt || 'immagine'}](${block.url})`;
      }
      return block.content;
    }).join('\n\n');
    onChange(newContent);
  };

  // Move block up/down
  const moveBlock = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= blocks.length) return;

    const newBlocks = [...blocks];
    [newBlocks[index], newBlocks[newIndex]] = [newBlocks[newIndex], newBlocks[index]];
    rebuildContent(newBlocks);
  };

  // Delete block
  const deleteBlock = (index: number) => {
    const newBlocks = blocks.filter((_, i) => i !== index);
    rebuildContent(newBlocks);
  };

  // Drag and drop handlers
  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      return;
    }

    const newBlocks = [...blocks];
    const [draggedBlock] = newBlocks.splice(draggedIndex, 1);
    newBlocks.splice(targetIndex, 0, draggedBlock);
    rebuildContent(newBlocks);
    setDraggedIndex(null);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const openImageDialog = () => {
    setImageUrl('');
    setImageAlt('');
    setImageDialogOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: language === 'it' ? 'Errore' : 'Error',
        description: language === 'it' ? 'Seleziona un file immagine valido' : 'Please select a valid image file',
        variant: 'destructive'
      });
      return;
    }

    setUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `content/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('site-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('site-images')
        .getPublicUrl(filePath);

      setImageUrl(publicUrlData.publicUrl);
      
      toast({
        title: language === 'it' ? 'Caricato' : 'Uploaded',
        description: language === 'it' ? 'Immagine caricata con successo' : 'Image uploaded successfully'
      });
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({
        title: language === 'it' ? 'Errore' : 'Error',
        description: error.message || (language === 'it' ? 'Errore nel caricamento' : 'Upload error'),
        variant: 'destructive'
      });
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const insertImage = () => {
    if (!imageUrl) return;

    // Format: ![alt|size:medium|align:center](url)
    const formatParts = [imageAlt || 'immagine'];
    if (imageSize !== 'full') formatParts.push(`size:${imageSize}`);
    if (imageAlign !== 'center') formatParts.push(`align:${imageAlign}`);
    
    const imageMarkdown = `\n![${formatParts.join('|')}](${imageUrl})\n`;
    const newValue = value + imageMarkdown;
    
    onChange(newValue);
    setImageDialogOpen(false);
    setImageUrl('');
    setImageAlt('');
    setImageSize('full');
    setImageAlign('center');

    toast({
      title: language === 'it' ? 'Immagine aggiunta' : 'Image added',
      description: language === 'it' ? 'Puoi riordinare le immagini nella vista visuale' : 'You can reorder images in the visual view'
    });
  };

  // Update text block content
  const updateTextBlock = (index: number, newContent: string) => {
    const newBlocks = [...blocks];
    newBlocks[index] = { ...newBlocks[index], content: newContent };
    rebuildContent(newBlocks);
  };

  return (
    <div className="space-y-2">
      {/* Toolbar - prominent styling */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-primary/5 rounded-lg border-2 border-primary/20 shadow-sm">
        <TooltipProvider delayDuration={300}>
          {/* Formatting buttons - always active */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 hover:bg-primary/10 hover:text-primary"
                onClick={() => applyFormat('bold')}
              >
                <Bold className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{language === 'it' ? 'Grassetto' : 'Bold'}</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 hover:bg-primary/10 hover:text-primary"
                onClick={() => applyFormat('italic')}
              >
                <Italic className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{language === 'it' ? 'Corsivo' : 'Italic'}</TooltipContent>
          </Tooltip>
          
          <Separator orientation="vertical" className="h-6 mx-1" />
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 hover:bg-primary/10 hover:text-primary"
                onClick={() => applyFormat('h1')}
              >
                <Heading1 className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{language === 'it' ? 'Titolo 1' : 'Heading 1'}</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 hover:bg-primary/10 hover:text-primary"
                onClick={() => applyFormat('h2')}
              >
                <Heading2 className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{language === 'it' ? 'Titolo 2' : 'Heading 2'}</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 hover:bg-primary/10 hover:text-primary"
                onClick={() => applyFormat('h3')}
              >
                <Heading3 className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{language === 'it' ? 'Titolo 3' : 'Heading 3'}</TooltipContent>
          </Tooltip>
          
          <Separator orientation="vertical" className="h-6 mx-1" />
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 hover:bg-primary/10 hover:text-primary"
                onClick={() => applyFormat('ul')}
              >
                <List className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{language === 'it' ? 'Lista puntata' : 'Bullet list'}</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 hover:bg-primary/10 hover:text-primary"
                onClick={() => applyFormat('ol')}
              >
                <ListOrdered className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{language === 'it' ? 'Lista numerata' : 'Numbered list'}</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8 hover:bg-primary/10 hover:text-primary"
                onClick={() => applyFormat('quote')}
              >
                <Quote className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{language === 'it' ? 'Citazione' : 'Quote'}</TooltipContent>
          </Tooltip>
          
          <Separator orientation="vertical" className="h-6 mx-1" />

          {/* Font selector */}
          <Select 
            onValueChange={(font) => {
              if (viewMode === 'visual') {
                const el = visualEditorRef.current;
                const selection = window.getSelection();
                if (!el || !selection || selection.rangeCount === 0) return;
                const range = selection.getRangeAt(0);
                if (!el.contains(range.commonAncestorContainer)) return;

                const span = document.createElement('span');
                span.style.fontFamily = font;
                try {
                  span.appendChild(range.extractContents());
                  range.insertNode(span);
                  if (editingBlockIndex !== null) updateTextBlock(editingBlockIndex, el.innerHTML);
                  else if (newBlockContent !== null) setNewBlockContent(el.innerHTML);
                } catch {
                  // no-op
                }
                return;
              }

              const textarea = textareaRef.current;
              if (!textarea) return;
              const start = textarea.selectionStart;
              const end = textarea.selectionEnd;
              const currentValue = textarea.value;
              const selectedText = currentValue.substring(start, end) || 'testo';
              const fontHtml = `<span style="font-family: ${font}">${selectedText}</span>`;
              const newValue = currentValue.substring(0, start) + fontHtml + currentValue.substring(end);
              onChange(newValue);
            }}
          >
            <SelectTrigger className="w-[120px] h-8 text-xs border-primary/30 hover:border-primary">
              <SelectValue placeholder={language === 'it' ? 'Font' : 'Font'} />
            </SelectTrigger>
            <SelectContent className="bg-popover border border-border shadow-lg z-50">
              <SelectItem value="Arial">Arial</SelectItem>
              <SelectItem value="Times New Roman">Times New Roman</SelectItem>
              <SelectItem value="Verdana">Verdana</SelectItem>
              <SelectItem value="Georgia">Georgia</SelectItem>
              <SelectItem value="Courier New">Courier New</SelectItem>
              <SelectItem value="Trebuchet MS">Trebuchet MS</SelectItem>
            </SelectContent>
          </Select>
          
          <Separator orientation="vertical" className="h-6 mx-1" />
          
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={openImageDialog}
            className="gap-2"
          >
            <Image className="w-4 h-4" />
            {language === 'it' ? 'Immagine' : 'Image'}
          </Button>
        </TooltipProvider>
        
        <div className="flex-1" />
        
        <Separator orientation="vertical" className="h-6 mx-2" />
        
        <div className="flex items-center gap-1 bg-muted/50 rounded-md p-1">
          <Button
            type="button"
            variant={viewMode === 'visual' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('visual')}
            className="gap-1"
          >
            <Eye className="w-4 h-4" />
            {language === 'it' ? 'Visuale' : 'Visual'}
          </Button>
          <Button
            type="button"
            variant={viewMode === 'code' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('code')}
            className="gap-1"
          >
            <Code className="w-4 h-4" />
            {language === 'it' ? 'Codice' : 'Code'}
          </Button>
        </div>
      </div>

      {viewMode === 'code' ? (
        /* Code Editor */
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={handleTextChange}
          placeholder={placeholder}
          className={`min-h-[300px] font-mono text-sm ${className}`}
        />
      ) : (
        /* Visual Editor with drag-and-drop */
        <div className="space-y-3 min-h-[300px] p-4 pl-14 border border-border rounded-lg bg-background">
          {blocks.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                {language === 'it' 
                  ? 'Inizia a scrivere o aggiungi un\'immagine...' 
                  : 'Start typing or add an image...'}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onChange(language === 'it' ? 'Inizia a scrivere qui...' : 'Start writing here...')}
                className="gap-2"
              >
                <Type className="w-4 h-4" />
                {language === 'it' ? 'Aggiungi testo' : 'Add text'}
              </Button>
            </div>
          ) : (
            blocks.map((block, index) => (
              <div
                key={index}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                className={`group relative rounded-lg border transition-all ${
                  draggedIndex === index 
                    ? 'opacity-50 border-primary border-dashed' 
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {/* Drag handle and controls - hidden when editing this block */}
                {editingBlockIndex !== index && (
                  <div className="absolute -left-12 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-1 bg-background rounded-lg shadow-md border border-border p-1 z-10">
                    <div className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded">
                      <GripVertical className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6"
                      onClick={() => moveBlock(index, 'up')}
                      disabled={index === 0}
                    >
                      <ArrowUp className="w-3 h-3" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6"
                      onClick={() => moveBlock(index, 'down')}
                      disabled={index === blocks.length - 1}
                    >
                      <ArrowDown className="w-3 h-3" />
                    </Button>
                  </div>
                )}

                {block.type === 'image' ? (
                  /* Image Block */
                  <div className="relative p-3">
                    <img
                      src={block.url}
                      alt={block.alt}
                      className="w-full max-h-48 object-contain rounded-lg bg-muted/30"
                    />
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="w-7 h-7"
                        onClick={() => deleteBlock(index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    {block.alt && (
                      <p className="text-xs text-center text-muted-foreground mt-1 italic">
                        {block.alt}
                      </p>
                    )}
                  </div>
                ) : (
                  /* Text Block - click to edit, otherwise show rendered */
                  <div className="relative p-3 min-h-[60px]">
                    {editingBlockIndex === index ? (
                      <div
                        ref={(el) => {
                          if (el && el.innerHTML !== block.content) {
                            // Only set innerHTML once when starting to edit
                            if (!el.dataset.initialized) {
                              el.innerHTML = block.content || '';
                              el.dataset.initialized = 'true';
                              el.focus();
                              // Place cursor at end
                              const range = document.createRange();
                              const sel = window.getSelection();
                              range.selectNodeContents(el);
                              range.collapse(false);
                              sel?.removeAllRanges();
                              sel?.addRange(range);
                            }
                          }
                          // Store ref for toolbar
                          (visualEditorRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
                        }}
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => {
                          const content = (e.currentTarget as HTMLDivElement).innerHTML;
                          updateTextBlock(index, content);
                          setEditingBlockIndex(null);
                        }}
                        className="min-h-[100px] border-2 border-primary rounded-md p-2 bg-background focus:outline-none prose prose-sm max-w-none"
                      />
                    ) : (
                      <div 
                        className="prose prose-sm max-w-none cursor-text min-h-[40px] hover:bg-muted/30 rounded p-2 transition-colors"
                        onClick={() => setEditingBlockIndex(index)}
                        dangerouslySetInnerHTML={{ __html: renderForVisual(block.content) }}
                      />
                    )}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="w-6 h-6 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => deleteBlock(index)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
          
          {/* New text block being added */}
          {newBlockContent !== null && (
            <div className="relative rounded-lg border-2 border-primary p-3 bg-primary/5">
              <div
                ref={(el) => {
                  if (el && !el.dataset.initialized) {
                    el.innerHTML = '';
                    el.dataset.initialized = 'true';
                    el.focus();
                  }
                  (visualEditorRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
                }}
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => {
                  const content = (e.currentTarget as HTMLDivElement).innerHTML;
                  if (content.trim()) {
                    const newContent = value.trim() + '\n\n' + content.trim();
                    onChange(newContent);
                  }
                  setNewBlockContent(null);
                }}
                className="min-h-[100px] border border-border rounded-md p-2 bg-background focus:outline-none prose prose-sm max-w-none"
                data-placeholder={language === 'it' ? 'Scrivi qui il nuovo testo...' : 'Write your new text here...'}
              />
            </div>
          )}

          {/* Add text block button */}
          {blocks.length > 0 && newBlockContent === null && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full border-dashed mt-3"
              onClick={() => setNewBlockContent('')}
            >
              <Plus className="w-4 h-4 mr-2" />
              {language === 'it' ? 'Aggiungi testo' : 'Add text'}
            </Button>
          )}
        </div>
      )}

      {/* Image Insert Dialog */}
      <Dialog open={imageDialogOpen} onOpenChange={setImageDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {language === 'it' ? 'Aggiungi Immagine' : 'Add Image'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Upload Section */}
            <div className="space-y-2">
              <Label>{language === 'it' ? 'Carica nuova immagine' : 'Upload new image'}</Label>
              <div className="flex gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="w-full gap-2"
                >
                  {uploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  {uploading 
                    ? (language === 'it' ? 'Caricamento...' : 'Uploading...') 
                    : (language === 'it' ? 'Scegli file' : 'Choose file')}
                </Button>
              </div>
            </div>

            {/* Or use URL */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  {language === 'it' ? 'oppure' : 'or'}
                </span>
              </div>
            </div>

            {/* URL Input */}
            <div className="space-y-2">
              <Label htmlFor="imageUrl">{language === 'it' ? 'URL Immagine' : 'Image URL'}</Label>
              <Input
                id="imageUrl"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="input-styled"
              />
            </div>

            {/* Alt Text */}
            <div className="space-y-2">
              <Label htmlFor="imageAlt">
                {language === 'it' ? 'Testo alternativo (alt)' : 'Alt text'}
              </Label>
              <Input
                id="imageAlt"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder={language === 'it' ? 'Descrizione immagine' : 'Image description'}
                className="input-styled"
              />
            </div>

            {/* Image Size */}
            <div className="space-y-2">
              <Label>{language === 'it' ? 'Dimensione' : 'Size'}</Label>
              <div className="grid grid-cols-4 gap-2">
                {(['small', 'medium', 'large', 'full'] as const).map((size) => (
                  <Button
                    key={size}
                    type="button"
                    variant={imageSize === size ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setImageSize(size)}
                    className="text-xs"
                  >
                    {size === 'small' ? (language === 'it' ? 'Piccola' : 'Small') :
                     size === 'medium' ? (language === 'it' ? 'Media' : 'Medium') :
                     size === 'large' ? (language === 'it' ? 'Grande' : 'Large') :
                     (language === 'it' ? 'Piena' : 'Full')}
                  </Button>
                ))}
              </div>
            </div>

            {/* Image Alignment */}
            <div className="space-y-2">
              <Label>{language === 'it' ? 'Allineamento' : 'Alignment'}</Label>
              <div className="grid grid-cols-3 gap-2">
                {(['left', 'center', 'right'] as const).map((align) => (
                  <Button
                    key={align}
                    type="button"
                    variant={imageAlign === align ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setImageAlign(align)}
                    className="text-xs"
                  >
                    {align === 'left' ? (language === 'it' ? 'Sinistra' : 'Left') :
                     align === 'center' ? (language === 'it' ? 'Centro' : 'Center') :
                     (language === 'it' ? 'Destra' : 'Right')}
                  </Button>
                ))}
              </div>
            </div>

            {/* Preview */}
            {imageUrl && (
              <div className="space-y-2">
                <Label>{language === 'it' ? 'Anteprima' : 'Preview'}</Label>
                <div className={`border border-border rounded-lg overflow-hidden bg-muted/30 p-2 flex ${
                  imageAlign === 'left' ? 'justify-start' : 
                  imageAlign === 'right' ? 'justify-end' : 'justify-center'
                }`}>
                  <img 
                    src={imageUrl} 
                    alt={imageAlt || 'preview'} 
                    className={`object-contain rounded ${
                      imageSize === 'small' ? 'max-h-20 max-w-[25%]' :
                      imageSize === 'medium' ? 'max-h-28 max-w-[50%]' :
                      imageSize === 'large' ? 'max-h-36 max-w-[75%]' :
                      'max-h-40 w-full'
                    }`}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder.svg';
                    }}
                  />
                </div>
              </div>
            )}

            <Button 
              onClick={insertImage} 
              disabled={!imageUrl}
              className="w-full btn-primary"
            >
              {language === 'it' ? 'Aggiungi' : 'Add'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ContentEditor;
