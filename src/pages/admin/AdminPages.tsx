import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Edit, Trash2, FileText, Globe, Eye, Send, Copy, History, RotateCcw } from 'lucide-react';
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
import SaveConfirmationDialog from '@/components/admin/SaveConfirmationDialog';
import { useAuth } from '@/contexts/AuthContext';
import { format, Locale } from 'date-fns';
import { it, enUS, fr, es } from 'date-fns/locale';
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

interface PageVersion {
  id: string;
  page_id: string;
  version_number: number;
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
  created_by: string | null;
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

const dateLocales: Record<string, Locale> = { it, en: enUS, fr, es };

const AdminPages: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const { isSuperAdmin, user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<Partial<Page> | null>(null);
  const [saving, setSaving] = useState(false);
  const [activeLang, setActiveLang] = useState<string>('it');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'saved'>('all');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingPublish, setPendingPublish] = useState(false);
  
  // Version history state
  const [versionsDialogOpen, setVersionsDialogOpen] = useState(false);
  const [selectedPageForVersions, setSelectedPageForVersions] = useState<Page | null>(null);
  const [versions, setVersions] = useState<PageVersion[]>([]);
  const [loadingVersions, setLoadingVersions] = useState(false);

  const filteredPages = pages.filter(page => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'published') return page.is_published;
    if (statusFilter === 'saved') return !page.is_published;
    return true;
  });


  useEffect(() => {
    fetchPages();
  }, []);

  // Handle edit query parameter to auto-open editor
  useEffect(() => {
    const editSlug = searchParams.get('edit');
    if (editSlug && pages.length > 0 && !dialogOpen) {
      const pageToEdit = pages.find(p => p.slug === editSlug);
      if (pageToEdit) {
        setEditingPage({ ...pageToEdit });
        setActiveLang('it');
        setDialogOpen(true);
        // Clear the query param
        setSearchParams({});
      }
    }
  }, [searchParams, pages, dialogOpen]);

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

  const handleSaveClick = (publish: boolean = false) => {
    setPendingPublish(publish);
    setShowConfirmDialog(true);
  };

  const handleConfirmSave = async () => {
    if (!editingPage || !editingPage.slug) return;
    setSaving(true);
    setShowConfirmDialog(false);

    try {
      if (editingPage.id) {
        // Fetch current page data to save as version
        const { data: currentPage } = await supabase
          .from('pages')
          .select('*')
          .eq('id', editingPage.id)
          .single();

        if (currentPage) {
          // Get the next version number
          const { data: latestVersion } = await supabase
            .from('page_versions')
            .select('version_number')
            .eq('page_id', editingPage.id)
            .order('version_number', { ascending: false })
            .limit(1)
            .single();

          const nextVersionNumber = (latestVersion?.version_number || 0) + 1;

          // Save current version before updating
          await supabase.from('page_versions').insert({
            page_id: editingPage.id,
            version_number: nextVersionNumber,
            slug: currentPage.slug,
            title_it: currentPage.title_it,
            title_en: currentPage.title_en,
            title_fr: currentPage.title_fr,
            title_es: currentPage.title_es,
            content_it: currentPage.content_it,
            content_en: currentPage.content_en,
            content_fr: currentPage.content_fr,
            content_es: currentPage.content_es,
            meta_description_it: currentPage.meta_description_it,
            meta_description_en: currentPage.meta_description_en,
            meta_description_fr: currentPage.meta_description_fr,
            meta_description_es: currentPage.meta_description_es,
            featured_image_url: currentPage.featured_image_url,
            is_published: currentPage.is_published,
            created_by: user?.id,
          });
        }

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
            is_published: pendingPublish ? true : editingPage.is_published,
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
            is_published: pendingPublish ? true : editingPage.is_published,
          });

        if (error) throw error;
      }

      toast({
        title: t('success'),
        description: pendingPublish 
          ? (language === 'it' ? 'Pagina pubblicata con successo' : 'Page published successfully')
          : (language === 'it' ? 'Pagina salvata con successo' : 'Page saved successfully')
      });

      setDialogOpen(false);
      setEditingPage(null);
      setPendingPublish(false);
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

  // Version history functions (only for super_admin)
  const fetchVersions = async (pageId: string) => {
    setLoadingVersions(true);
    try {
      const { data, error } = await supabase
        .from('page_versions')
        .select('*')
        .eq('page_id', pageId)
        .order('version_number', { ascending: false });

      if (error) throw error;
      setVersions(data || []);
    } catch (error) {
      console.error('Error fetching versions:', error);
      setVersions([]);
    } finally {
      setLoadingVersions(false);
    }
  };

  const openVersionsDialog = async (page: Page) => {
    setSelectedPageForVersions(page);
    setVersionsDialogOpen(true);
    await fetchVersions(page.id);
  };

  const restoreVersion = async (version: PageVersion) => {
    if (!confirm(language === 'it' 
      ? 'Sei sicuro di voler ripristinare questa versione? La versione attuale verrà sovrascritta.' 
      : 'Are you sure you want to restore this version? The current version will be overwritten.'
    )) return;

    try {
      // Update page with version data
      const { error } = await supabase
        .from('pages')
        .update({
          slug: version.slug,
          title_it: version.title_it,
          title_en: version.title_en,
          title_fr: version.title_fr,
          title_es: version.title_es,
          content_it: version.content_it,
          content_en: version.content_en,
          content_fr: version.content_fr,
          content_es: version.content_es,
          meta_description_it: version.meta_description_it,
          meta_description_en: version.meta_description_en,
          meta_description_fr: version.meta_description_fr,
          meta_description_es: version.meta_description_es,
          featured_image_url: version.featured_image_url,
          is_published: version.is_published,
        })
        .eq('id', version.page_id);

      if (error) throw error;

      // Delete all versions for this page (cleanup)
      await supabase
        .from('page_versions')
        .delete()
        .eq('page_id', version.page_id);

      toast({
        title: t('success'),
        description: language === 'it' ? 'Versione ripristinata con successo' : 'Version restored successfully'
      });

      setVersionsDialogOpen(false);
      setSelectedPageForVersions(null);
      setVersions([]);
      fetchPages();
    } catch (error: any) {
      console.error('Error restoring version:', error);
      toast({
        title: t('error'),
        description: error.message || (language === 'it' ? 'Errore nel ripristino' : 'Error restoring'),
        variant: 'destructive'
      });
    }
  };

  const handleDelete = async (id: string, slug: string) => {
    if (slug === 'home') {
      toast({
        title: t('error'),
        description: language === 'it' ? 'La pagina Home non può essere eliminata' : 'The Home page cannot be deleted',
        variant: 'destructive'
      });
      return;
    }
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

  const handleDuplicate = async (page: Page) => {
    const newSlug = `${page.slug}-${language === 'it' ? 'copia' : 'copy'}`;
    
    // Check if slug already exists and append number if needed
    let finalSlug = newSlug;
    let counter = 1;
    const existingSlugs = pages.map(p => p.slug);
    while (existingSlugs.includes(finalSlug)) {
      finalSlug = `${newSlug}-${counter}`;
      counter++;
    }

    try {
      const { error } = await supabase.from('pages').insert({
        slug: finalSlug,
        title_it: page.title_it ? `${page.title_it} (${language === 'it' ? 'copia' : 'copy'})` : null,
        title_en: page.title_en ? `${page.title_en} (copy)` : null,
        title_fr: page.title_fr ? `${page.title_fr} (copie)` : null,
        title_es: page.title_es ? `${page.title_es} (copia)` : null,
        content_it: page.content_it,
        content_en: page.content_en,
        content_fr: page.content_fr,
        content_es: page.content_es,
        meta_description_it: page.meta_description_it,
        meta_description_en: page.meta_description_en,
        meta_description_fr: page.meta_description_fr,
        meta_description_es: page.meta_description_es,
        featured_image_url: page.featured_image_url,
        is_published: false, // Always unpublished initially
      });

      if (error) throw error;

      toast({
        title: t('success'),
        description: language === 'it' ? 'Pagina duplicata con successo' : 'Page duplicated successfully'
      });

      fetchPages();
    } catch (error: any) {
      console.error('Error duplicating page:', error);
      toast({
        title: t('error'),
        description: error.message || (language === 'it' ? 'Errore nella duplicazione' : 'Error duplicating'),
        variant: 'destructive'
      });
    }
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
                        {page.featured_image_url ? (
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                            <img 
                              src={page.featured_image_url} 
                              alt="" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <FileText className="w-5 h-5 text-primary" />
                          </div>
                        )}
                        <div className="flex flex-col">
                          <span className="font-medium text-foreground">
                            {page[`title_${language}` as keyof Page] as string || page.title_it || page.slug}
                          </span>
                          {page.slug === 'home' && (
                            <Badge className="w-fit mt-1 bg-blue-500/20 text-blue-700 dark:text-blue-400 border border-blue-500/30">
                              Home
                            </Badge>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground font-mono text-sm">/{page.slug}</td>
                    <td className="px-4 py-3">
                      <Badge 
                        className={`cursor-pointer transition-all duration-200 ${page.is_published 
                          ? 'bg-green-500/15 text-green-700 dark:text-green-400 border border-green-500/40 hover:bg-green-500/25' 
                          : 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/40 hover:bg-amber-500/25'}`}
                        onClick={() => togglePublished(page)}
                      >
                        <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 ${page.is_published ? 'bg-green-500' : 'bg-amber-500'}`} />
                        {page.is_published 
                          ? (language === 'it' ? 'Pubblicata' : 'Published')
                          : (language === 'it' ? 'Bozza' : 'Draft')}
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
                          onClick={() => handleDuplicate(page)}
                          title={language === 'it' ? 'Duplica' : 'Duplicate'}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                        {isSuperAdmin && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => openVersionsDialog(page)}
                            title={language === 'it' ? 'Cronologia versioni' : 'Version history'}
                          >
                            <History className="w-4 h-4" />
                          </Button>
                        )}
                        {page.slug !== 'home' && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDelete(page.id, page.slug)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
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
                      <Label>{language === 'it' ? 'Titolo' : 'Title'}</Label>
                      <Input
                        value={(editingPage[`title_${lang}` as keyof typeof editingPage] as string) || ''}
                        onChange={(e) => updateField(`title_${lang}`, e.target.value)}
                        className="input-styled"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Meta Description</Label>
                      <Input
                        value={(editingPage[`meta_description_${lang}` as keyof typeof editingPage] as string) || ''}
                        onChange={(e) => updateField(`meta_description_${lang}`, e.target.value)}
                        className="input-styled"
                        maxLength={160}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{language === 'it' ? 'Contenuto' : 'Content'}</Label>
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
                      onClick={() => {
                        // Handle special routes
                        const specialRoutes: Record<string, string> = {
                          'home': '/',
                          'sviluppo-web': '/sviluppo-web',
                          'marketing-digitale': '/marketing-digitale',
                          'chi-siamo': '/chi-siamo',
                          'contatti': '/contatti',
                          'servizi': '/servizi',
                        };
                        const url = specialRoutes[editingPage.slug!] || `/pagina/${editingPage.slug}`;
                        window.open(url, '_blank');
                      }}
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
                  <Button onClick={() => handleSaveClick(false)} disabled={saving} variant="secondary">
                    {saving ? t('loading') : t('save')}
                  </Button>
                  <Button 
                    onClick={() => handleSaveClick(true)}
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

      <SaveConfirmationDialog
        open={showConfirmDialog}
        onOpenChange={setShowConfirmDialog}
        onConfirm={handleConfirmSave}
        saving={saving}
      />

      {/* Version History Dialog - Only for Super Admin */}
      {isSuperAdmin && (
        <Dialog open={versionsDialogOpen} onOpenChange={setVersionsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {language === 'it' ? 'Cronologia versioni' : 'Version History'}
                {selectedPageForVersions && (
                  <span className="text-muted-foreground font-normal ml-2">
                    - {selectedPageForVersions[`title_${language}` as keyof Page] as string || selectedPageForVersions.title_it || selectedPageForVersions.slug}
                  </span>
                )}
              </DialogTitle>
            </DialogHeader>

            <div className="py-4">
              {loadingVersions ? (
                <div className="text-center py-8 text-muted-foreground">{t('loading')}</div>
              ) : versions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  {language === 'it' ? 'Nessuna versione precedente disponibile' : 'No previous versions available'}
                </div>
              ) : (
                <div className="space-y-3">
                  {versions.map((version) => (
                    <div 
                      key={version.id} 
                      className="flex items-center justify-between p-4 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="font-medium">
                          {language === 'it' ? 'Versione' : 'Version'} {version.version_number}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {format(new Date(version.created_at), 'PPpp', { locale: dateLocales[language] || dateLocales.it })}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {version[`title_${language}` as keyof PageVersion] as string || version.title_it || version.slug}
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => restoreVersion(version)}
                        className="gap-2"
                      >
                        <RotateCcw className="w-4 h-4" />
                        {language === 'it' ? 'Ripristina' : 'Restore'}
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default AdminPages;
