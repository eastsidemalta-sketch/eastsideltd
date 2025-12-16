import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, FileText, Globe, Sparkles, Loader2, Eye, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import ImageUpload from '@/components/admin/ImageUpload';
import ContentEditor from '@/components/admin/ContentEditor';

interface Page {
  id: string;
  slug: string;
  title_it: string | null;
  title_en: string | null;
  title_fr: string | null;
  title_es: string | null;
  content_it: string | null;
  content_en: string | null;
  content_fr: string | null;
  content_es: string | null;
  meta_description_it: string | null;
  meta_description_en: string | null;
  meta_description_fr: string | null;
  meta_description_es: string | null;
  featured_image_url: string | null;
  is_published: boolean;
  created_at: string;
}

const emptyPage: Omit<Page, 'id' | 'created_at'> = {
  slug: '',
  title_it: '',
  title_en: '',
  title_fr: '',
  title_es: '',
  content_it: '',
  content_en: '',
  content_fr: '',
  content_es: '',
  meta_description_it: '',
  meta_description_en: '',
  meta_description_fr: '',
  meta_description_es: '',
  featured_image_url: null,
  is_published: false,
};

const AdminPages: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<Partial<Page> | null>(null);
  const [saving, setSaving] = useState(false);
  const [activeLang, setActiveLang] = useState<string>('it');
  const [aiTopic, setAiTopic] = useState('');
  const [aiGenerating, setAiGenerating] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'saved'>('all');

  const filteredPages = pages.filter(page => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'published') return page.is_published;
    if (statusFilter === 'saved') return !page.is_published;
    return true;
  });

  const generateAIContent = async (type: 'title' | 'meta' | 'content', targetLang: string) => {
    if (!aiTopic.trim()) {
      toast({
        title: language === 'it' ? 'Argomento richiesto' : 'Topic required',
        description: language === 'it' ? 'Inserisci un argomento per generare il contenuto' : 'Enter a topic to generate content',
        variant: 'destructive'
      });
      return;
    }

    setAiGenerating(`${type}_${targetLang}`);

    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: { topic: aiTopic, type, targetLanguage: targetLang }
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);

      const fieldName = type === 'title' ? `title_${targetLang}` : type === 'meta' ? `meta_description_${targetLang}` : `content_${targetLang}`;
      updateField(fieldName, data.content);

      toast({
        title: language === 'it' ? 'Contenuto generato' : 'Content generated',
        description: language === 'it' ? 'Il contenuto AI è stato generato con successo' : 'AI content has been generated successfully'
      });
    } catch (error: any) {
      console.error('AI generation error:', error);
      toast({
        title: language === 'it' ? 'Errore generazione' : 'Generation error',
        description: error.message || (language === 'it' ? 'Errore nella generazione AI' : 'AI generation error'),
        variant: 'destructive'
      });
    } finally {
      setAiGenerating(null);
    }
  };

  const generateAllLanguages = async (type: 'title' | 'meta' | 'content') => {
    if (!aiTopic.trim()) {
      toast({
        title: language === 'it' ? 'Argomento richiesto' : 'Topic required',
        description: language === 'it' ? 'Inserisci un argomento per generare il contenuto' : 'Enter a topic to generate content',
        variant: 'destructive'
      });
      return;
    }

    setAiGenerating(`${type}_all`);

    try {
      for (const lang of ['it', 'en', 'fr', 'es']) {
        const { data, error } = await supabase.functions.invoke('generate-content', {
          body: { topic: aiTopic, type, targetLanguage: lang }
        });

        if (error) throw error;
        if (data.error) throw new Error(data.error);

        const fieldName = type === 'title' ? `title_${lang}` : type === 'meta' ? `meta_description_${lang}` : `content_${lang}`;
        updateField(fieldName, data.content);
      }

      toast({
        title: language === 'it' ? 'Contenuti generati' : 'Content generated',
        description: language === 'it' ? 'Contenuti generati per tutte le lingue' : 'Content generated for all languages'
      });
    } catch (error: any) {
      console.error('AI generation error:', error);
      toast({
        title: language === 'it' ? 'Errore generazione' : 'Generation error',
        description: error.message || (language === 'it' ? 'Errore nella generazione AI' : 'AI generation error'),
        variant: 'destructive'
      });
    } finally {
      setAiGenerating(null);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      const { data, error } = await supabase
        .from('pages')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPages(data || []);
    } catch (error) {
      console.error('Error fetching pages:', error);
      toast({
        title: t('error'),
        description: language === 'it' ? 'Errore nel caricamento delle pagine' : 'Error loading pages',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!editingPage || !editingPage.slug) return;
    setSaving(true);

    try {
      if (editingPage.id) {
        // Update
        const { error } = await supabase
          .from('pages')
          .update({
            slug: editingPage.slug,
            title_it: editingPage.title_it,
            title_en: editingPage.title_en,
            title_fr: editingPage.title_fr,
            title_es: editingPage.title_es,
            content_it: editingPage.content_it,
            content_en: editingPage.content_en,
            content_fr: editingPage.content_fr,
            content_es: editingPage.content_es,
            meta_description_it: editingPage.meta_description_it,
            meta_description_en: editingPage.meta_description_en,
            meta_description_fr: editingPage.meta_description_fr,
            meta_description_es: editingPage.meta_description_es,
            featured_image_url: editingPage.featured_image_url,
            is_published: editingPage.is_published,
          })
          .eq('id', editingPage.id);

        if (error) throw error;
      } else {
        // Create
        const { error } = await supabase
          .from('pages')
          .insert({
            slug: editingPage.slug,
            title_it: editingPage.title_it,
            title_en: editingPage.title_en,
            title_fr: editingPage.title_fr,
            title_es: editingPage.title_es,
            content_it: editingPage.content_it,
            content_en: editingPage.content_en,
            content_fr: editingPage.content_fr,
            content_es: editingPage.content_es,
            meta_description_it: editingPage.meta_description_it,
            meta_description_en: editingPage.meta_description_en,
            meta_description_fr: editingPage.meta_description_fr,
            meta_description_es: editingPage.meta_description_es,
            featured_image_url: editingPage.featured_image_url,
            is_published: editingPage.is_published,
          });

        if (error) throw error;
      }

      toast({
        title: t('success'),
        description: language === 'it' ? 'Pagina salvata con successo' : 'Page saved successfully'
      });

      setDialogOpen(false);
      setEditingPage(null);
      fetchPages();
    } catch (error: any) {
      console.error('Error saving page:', error);
      toast({
        title: t('error'),
        description: error.message || (language === 'it' ? 'Errore nel salvataggio' : 'Error saving'),
        variant: 'destructive'
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(language === 'it' ? 'Sei sicuro di voler eliminare questa pagina?' : 'Are you sure you want to delete this page?')) return;

    try {
      const { error } = await supabase.from('pages').delete().eq('id', id);
      if (error) throw error;

      toast({
        title: t('success'),
        description: language === 'it' ? 'Pagina eliminata' : 'Page deleted'
      });

      fetchPages();
    } catch (error) {
      console.error('Error deleting page:', error);
      toast({
        title: t('error'),
        description: language === 'it' ? 'Errore nell\'eliminazione' : 'Error deleting',
        variant: 'destructive'
      });
    }
  };

  const togglePublished = async (page: Page) => {
    try {
      const { error } = await supabase
        .from('pages')
        .update({ is_published: !page.is_published })
        .eq('id', page.id);

      if (error) throw error;
      fetchPages();
    } catch (error) {
      console.error('Error toggling published:', error);
    }
  };

  const openEditor = (page?: Page) => {
    setEditingPage(page ? { ...page } : { ...emptyPage });
    setActiveLang('it');
    setDialogOpen(true);
  };

  const updateField = (field: string, value: string | boolean) => {
    if (!editingPage) return;
    setEditingPage({ ...editingPage, [field]: value });
  };

  if (loading) {
    return <div className="animate-pulse">{t('loading')}</div>;
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">{t('pages')}</h1>
        <Button onClick={() => openEditor()} className="btn-primary gap-2">
          <Plus className="w-4 h-4" />
          {language === 'it' ? 'Nuova Pagina' : 'New Page'}
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <Button
          variant={statusFilter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setStatusFilter('all')}
        >
          {language === 'it' ? 'Tutte' : 'All'} ({pages.length})
        </Button>
        <Button
          variant={statusFilter === 'published' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setStatusFilter('published')}
          className={statusFilter === 'published' ? '' : 'text-green-600 border-green-500/30 hover:bg-green-500/10'}
        >
          {language === 'it' ? 'Pubblicate' : 'Published'} ({pages.filter(p => p.is_published).length})
        </Button>
        <Button
          variant={statusFilter === 'saved' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setStatusFilter('saved')}
          className={statusFilter === 'saved' ? '' : 'text-yellow-600 border-yellow-500/30 hover:bg-yellow-500/10'}
        >
          {language === 'it' ? 'Salvate' : 'Saved'} ({pages.filter(p => !p.is_published).length})
        </Button>
      </div>

      {/* Pages List */}
      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  {language === 'it' ? 'Titolo' : 'Title'}
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Slug</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  {language === 'it' ? 'Stato' : 'Status'}
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                  {language === 'it' ? 'Azioni' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPages.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                    {language === 'it' ? 'Nessuna pagina trovata' : 'No pages found'}
                  </td>
                </tr>
              ) : (
                filteredPages.map((page) => (
                  <tr key={page.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">
                          {page[`title_${language}` as keyof Page] as string || page.title_it || page.slug}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground font-mono text-sm">/{page.slug}</td>
                    <td className="px-4 py-3">
                      <Badge 
                        className={page.is_published 
                          ? 'bg-green-500/20 text-green-700 dark:text-green-400 border border-green-500/30' 
                          : 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border border-yellow-500/30'}
                        onClick={() => togglePublished(page)}
                        style={{ cursor: 'pointer' }}
                      >
                        {page.is_published 
                          ? (language === 'it' ? '● Pubblicata' : '● Published')
                          : (language === 'it' ? '○ Salvata' : '○ Saved')}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => openEditor(page)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDelete(page.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingPage?.id 
                ? (language === 'it' ? 'Modifica Pagina' : 'Edit Page')
                : (language === 'it' ? 'Nuova Pagina' : 'New Page')}
            </DialogTitle>
          </DialogHeader>

          {editingPage && (
            <div className="space-y-6 py-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug (URL)</Label>
                  <Input
                    id="slug"
                    value={editingPage.slug || ''}
                    onChange={(e) => updateField('slug', e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                    placeholder="my-page"
                    className="input-styled font-mono"
                  />
                </div>
                <div className="flex items-center space-x-3 pt-6">
                  <Switch
                    id="published"
                    checked={editingPage.is_published || false}
                    onCheckedChange={(checked) => updateField('is_published', checked)}
                  />
                  <Label htmlFor="published">
                    {language === 'it' ? 'Pubblicata' : 'Published'}
                  </Label>
                </div>
              </div>

              {/* Featured Image */}
              <div className="space-y-2">
                <Label>{language === 'it' ? 'Immagine in Evidenza' : 'Featured Image'}</Label>
                <ImageUpload
                  value={editingPage.featured_image_url || null}
                  onChange={(url) => updateField('featured_image_url', url || '')}
                  folder="pages"
                />
              </div>

              {/* AI Generation Section */}
              <div className="card-elevated p-4 bg-primary/5 border-primary/20">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">
                    {language === 'it' ? 'Generazione AI' : 'AI Generation'}
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label>{language === 'it' ? 'Argomento' : 'Topic'}</Label>
                    <Input
                      value={aiTopic}
                      onChange={(e) => setAiTopic(e.target.value)}
                      placeholder={language === 'it' ? 'Es: Servizi di web design per aziende' : 'E.g. Web design services for businesses'}
                      className="input-styled"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => generateAllLanguages('title')}
                      disabled={!!aiGenerating}
                      className="gap-1"
                    >
                      {aiGenerating === 'title_all' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      {language === 'it' ? 'Genera Titoli' : 'Generate Titles'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => generateAllLanguages('meta')}
                      disabled={!!aiGenerating}
                      className="gap-1"
                    >
                      {aiGenerating === 'meta_all' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      {language === 'it' ? 'Genera Meta' : 'Generate Meta'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => generateAllLanguages('content')}
                      disabled={!!aiGenerating}
                      className="gap-1"
                    >
                      {aiGenerating === 'content_all' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      {language === 'it' ? 'Genera Contenuti' : 'Generate Content'}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Language Tabs */}
              <Tabs value={activeLang} onValueChange={setActiveLang}>
                <TabsList className="w-full grid grid-cols-4">
                  <TabsTrigger value="it" className="gap-2">
                    <Globe className="w-3 h-3" /> IT
                  </TabsTrigger>
                  <TabsTrigger value="en" className="gap-2">
                    <Globe className="w-3 h-3" /> EN
                  </TabsTrigger>
                  <TabsTrigger value="fr" className="gap-2">
                    <Globe className="w-3 h-3" /> FR
                  </TabsTrigger>
                  <TabsTrigger value="es" className="gap-2">
                    <Globe className="w-3 h-3" /> ES
                  </TabsTrigger>
                </TabsList>

                {['it', 'en', 'fr', 'es'].map((lang) => (
                  <TabsContent key={lang} value={lang} className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>{language === 'it' ? 'Titolo' : 'Title'}</Label>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => generateAIContent('title', lang)}
                          disabled={!!aiGenerating}
                          className="h-7 px-2 text-xs gap-1"
                        >
                          {aiGenerating === `title_${lang}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          AI
                        </Button>
                      </div>
                      <Input
                        value={(editingPage[`title_${lang}` as keyof typeof editingPage] as string) || ''}
                        onChange={(e) => updateField(`title_${lang}`, e.target.value)}
                        className="input-styled"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Meta Description</Label>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => generateAIContent('meta', lang)}
                          disabled={!!aiGenerating}
                          className="h-7 px-2 text-xs gap-1"
                        >
                          {aiGenerating === `meta_${lang}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          AI
                        </Button>
                      </div>
                      <Input
                        value={(editingPage[`meta_description_${lang}` as keyof typeof editingPage] as string) || ''}
                        onChange={(e) => updateField(`meta_description_${lang}`, e.target.value)}
                        className="input-styled"
                        maxLength={160}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>{language === 'it' ? 'Contenuto' : 'Content'}</Label>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => generateAIContent('content', lang)}
                          disabled={!!aiGenerating}
                          className="h-7 px-2 text-xs gap-1"
                        >
                          {aiGenerating === `content_${lang}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          AI
                        </Button>
                      </div>
                      <ContentEditor
                        value={(editingPage[`content_${lang}` as keyof typeof editingPage] as string) || ''}
                        onChange={(value) => updateField(`content_${lang}`, value)}
                        language={language}
                        className="input-styled"
                      />
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t">
                <div className="flex items-center gap-2">
                  {editingPage.slug && (
                    <Button 
                      type="button"
                      variant="outline" 
                      onClick={() => window.open(`/pagina/${editingPage.slug}`, '_blank')}
                      className="gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      {language === 'it' ? 'Anteprima' : 'Preview'}
                    </Button>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    {t('cancel')}
                  </Button>
                  <Button onClick={handleSave} disabled={saving} variant="secondary">
                    {saving ? t('loading') : t('save')}
                  </Button>
                  <Button 
                    onClick={async () => {
                      await handleSave();
                      if (editingPage.slug) {
                        await supabase
                          .from('pages')
                          .update({ is_published: true })
                          .eq('slug', editingPage.slug);
                        fetchPages();
                        toast({
                          title: language === 'it' ? 'Pubblicato!' : 'Published!',
                          description: language === 'it' ? 'La pagina è ora visibile' : 'The page is now visible'
                        });
                      }
                    }} 
                    disabled={saving || !editingPage.slug}
                    className="btn-primary gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {language === 'it' ? 'Pubblica' : 'Publish'}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminPages;
