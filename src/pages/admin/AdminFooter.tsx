import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Columns, Link as LinkIcon, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import SaveConfirmationDialog from '@/components/admin/SaveConfirmationDialog';

interface FooterSettings {
  id: string;
  columns_count: number;
  copyright_text_it: string | null;
  copyright_text_en: string | null;
  copyright_text_fr: string | null;
  copyright_text_es: string | null;
  show_social_links: boolean;
}

interface FooterColumn {
  id: string;
  column_number: number;
  title_it: string | null;
  title_en: string | null;
  title_fr: string | null;
  title_es: string | null;
  content_type: string;
}

interface FooterLink {
  id: string;
  column_id: string;
  label_it: string;
  label_en: string | null;
  label_fr: string | null;
  label_es: string | null;
  url: string;
  display_order: number;
  is_visible: boolean;
}

const AdminFooter: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [settings, setSettings] = useState<FooterSettings | null>(null);
  const [columns, setColumns] = useState<FooterColumn[]>([]);
  const [links, setLinks] = useState<FooterLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [columnDialogOpen, setColumnDialogOpen] = useState(false);
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Partial<FooterColumn> | null>(null);
  const [editingLink, setEditingLink] = useState<Partial<FooterLink> | null>(null);
  const [saving, setSaving] = useState(false);
  const [activeLang, setActiveLang] = useState<string>('it');
  const [showColumnConfirm, setShowColumnConfirm] = useState(false);
  const [showLinkConfirm, setShowLinkConfirm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [settingsRes, columnsRes, linksRes] = await Promise.all([
        supabase.from('footer_settings').select('*').single(),
        supabase.from('footer_columns').select('*').order('column_number'),
        supabase.from('footer_links').select('*').order('display_order')
      ]);

      if (settingsRes.data) setSettings(settingsRes.data);
      if (columnsRes.data) setColumns(columnsRes.data);
      if (linksRes.data) setLinks(linksRes.data);
    } catch (error) {
      console.error('Error fetching footer data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (field: string, value: boolean | string | number) => {
    if (!settings) return;
    try {
      const { error } = await supabase
        .from('footer_settings')
        .update({ [field]: value })
        .eq('id', settings.id);

      if (error) throw error;
      setSettings({ ...settings, [field]: value } as FooterSettings);
      toast({ title: t('success'), description: language === 'it' ? 'Impostazioni aggiornate' : 'Settings updated' });
    } catch (error) {
      console.error('Error updating settings:', error);
      toast({ title: t('error'), variant: 'destructive' });
    }
  };

  const handleSaveColumnClick = () => {
    setShowColumnConfirm(true);
  };

  const handleConfirmSaveColumn = async () => {
    if (!editingColumn) return;
    setSaving(true);
    setShowColumnConfirm(false);

    try {
      if (editingColumn.id) {
        const { error } = await supabase
          .from('footer_columns')
          .update({
            title_it: editingColumn.title_it,
            title_en: editingColumn.title_en,
            title_fr: editingColumn.title_fr,
            title_es: editingColumn.title_es,
            content_type: editingColumn.content_type,
          })
          .eq('id', editingColumn.id);
        if (error) throw error;
      } else {
        const maxNumber = Math.max(...columns.map(c => c.column_number), 0);
        const { error } = await supabase
          .from('footer_columns')
          .insert({
            column_number: maxNumber + 1,
            title_it: editingColumn.title_it,
            title_en: editingColumn.title_en,
            title_fr: editingColumn.title_fr,
            title_es: editingColumn.title_es,
            content_type: editingColumn.content_type || 'links',
          });
        if (error) throw error;
      }

      toast({ title: t('success') });
      setColumnDialogOpen(false);
      setEditingColumn(null);
      fetchData();
    } catch (error: any) {
      console.error('Error saving column:', error);
      toast({ title: t('error'), description: error.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveLinkClick = () => {
    setShowLinkConfirm(true);
  };

  const handleConfirmSaveLink = async () => {
    if (!editingLink || !editingLink.label_it || !editingLink.url || !editingLink.column_id) return;
    setSaving(true);
    setShowLinkConfirm(false);

    try {
      if (editingLink.id) {
        const { error } = await supabase
          .from('footer_links')
          .update({
            label_it: editingLink.label_it,
            label_en: editingLink.label_en,
            label_fr: editingLink.label_fr,
            label_es: editingLink.label_es,
            url: editingLink.url,
            is_visible: editingLink.is_visible,
          })
          .eq('id', editingLink.id);
        if (error) throw error;
      } else {
        const columnLinks = links.filter(l => l.column_id === editingLink.column_id);
        const maxOrder = Math.max(...columnLinks.map(l => l.display_order), 0);
        const { error } = await supabase
          .from('footer_links')
          .insert({
            column_id: editingLink.column_id,
            label_it: editingLink.label_it,
            label_en: editingLink.label_en,
            label_fr: editingLink.label_fr,
            label_es: editingLink.label_es,
            url: editingLink.url,
            display_order: maxOrder + 1,
            is_visible: editingLink.is_visible ?? true,
          });
        if (error) throw error;
      }

      toast({ title: t('success') });
      setLinkDialogOpen(false);
      setEditingLink(null);
      fetchData();
    } catch (error: any) {
      console.error('Error saving link:', error);
      toast({ title: t('error'), description: error.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteColumn = async (id: string) => {
    if (!confirm(language === 'it' ? 'Eliminare questa colonna e tutti i suoi link?' : 'Delete this column and all its links?')) return;
    try {
      const { error } = await supabase.from('footer_columns').delete().eq('id', id);
      if (error) throw error;
      toast({ title: t('success') });
      fetchData();
    } catch (error) {
      console.error('Error deleting column:', error);
      toast({ title: t('error'), variant: 'destructive' });
    }
  };

  const handleDeleteLink = async (id: string) => {
    if (!confirm(language === 'it' ? 'Eliminare questo link?' : 'Delete this link?')) return;
    try {
      const { error } = await supabase.from('footer_links').delete().eq('id', id);
      if (error) throw error;
      toast({ title: t('success') });
      fetchData();
    } catch (error) {
      console.error('Error deleting link:', error);
      toast({ title: t('error'), variant: 'destructive' });
    }
  };

  const openColumnEditor = (column?: FooterColumn) => {
    setEditingColumn(column ? { ...column } : { content_type: 'links' });
    setActiveLang('it');
    setColumnDialogOpen(true);
  };

  const openLinkEditor = (columnId: string, link?: FooterLink) => {
    setEditingLink(link ? { ...link } : { column_id: columnId, is_visible: true });
    setActiveLang('it');
    setLinkDialogOpen(true);
  };

  if (loading) {
    return <div className="animate-pulse">{t('loading')}</div>;
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-foreground">Footer</h1>
      </div>

      {/* Settings Card */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'it' ? 'Impostazioni Footer' : 'Footer Settings'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>{language === 'it' ? 'Mostra Social Links' : 'Show Social Links'}</Label>
              <p className="text-sm text-muted-foreground">
                {language === 'it' ? 'Visualizza le icone social nel footer' : 'Display social icons in footer'}
              </p>
            </div>
            <Switch
              checked={settings?.show_social_links ?? true}
              onCheckedChange={(checked) => updateSettings('show_social_links', checked)}
            />
          </div>

          <div className="space-y-2">
            <Label>{language === 'it' ? 'Numero Colonne' : 'Number of Columns'}</Label>
            <Select
              value={String(settings?.columns_count || 3)}
              onValueChange={(value) => updateSettings('columns_count', parseInt(value))}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Copyright</Label>
            <Tabs defaultValue="it">
              <TabsList className="grid grid-cols-4 w-full max-w-xs">
                <TabsTrigger value="it">IT</TabsTrigger>
                <TabsTrigger value="en">EN</TabsTrigger>
                <TabsTrigger value="fr">FR</TabsTrigger>
                <TabsTrigger value="es">ES</TabsTrigger>
              </TabsList>
              {['it', 'en', 'fr', 'es'].map((lang) => (
                <TabsContent key={lang} value={lang}>
                  <Input
                    value={(settings?.[`copyright_text_${lang}` as keyof FooterSettings] as string) || ''}
                    onChange={(e) => updateSettings(`copyright_text_${lang}`, e.target.value)}
                    placeholder="© 2024 Company. All rights reserved."
                  />
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Columns */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Columns className="w-5 h-5" />
            {language === 'it' ? 'Colonne' : 'Columns'}
          </CardTitle>
          <Button onClick={() => openColumnEditor()} size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            {language === 'it' ? 'Aggiungi Colonna' : 'Add Column'}
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            {language === 'it' 
              ? `Sul sito verranno mostrate solo le prime ${settings?.columns_count || 3} colonne (in base all'impostazione "Numero Colonne" sopra).` 
              : `Only the first ${settings?.columns_count || 3} columns will be shown on the site (based on "Number of Columns" setting above).`}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {columns.map((column) => {
              const isHidden = column.column_number > (settings?.columns_count || 3);
              return (
              <div key={column.id} className={`border rounded-lg p-4 space-y-3 ${isHidden ? 'opacity-50 border-dashed' : ''}`}>
                {isHidden && (
                  <span className="text-xs bg-muted px-2 py-1 rounded">
                    {language === 'it' ? 'Non visibile sul sito' : 'Not visible on site'}
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">
                    {column[`title_${language}` as keyof FooterColumn] as string || column.title_it || `Colonna ${column.column_number}`}
                  </h3>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => openColumnEditor(column)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDeleteColumn(column.id)} className="text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground uppercase">{column.content_type}</p>

                {/* Links in this column */}
                <div className="space-y-1">
                  {links.filter(l => l.column_id === column.id).map((link) => (
                    <div key={link.id} className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded">
                      <span className={!link.is_visible ? 'opacity-50' : ''}>
                        {link[`label_${language}` as keyof FooterLink] as string || link.label_it}
                      </span>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => openLinkEditor(column.id, link)}>
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-destructive" onClick={() => handleDeleteLink(link.id)}>
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" size="sm" className="w-full gap-2" onClick={() => openLinkEditor(column.id)}>
                  <Plus className="w-3 h-3" />
                  {language === 'it' ? 'Aggiungi Link' : 'Add Link'}
                </Button>
              </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Column Edit Dialog */}
      <Dialog open={columnDialogOpen} onOpenChange={setColumnDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingColumn?.id ? (language === 'it' ? 'Modifica Colonna' : 'Edit Column') : (language === 'it' ? 'Nuova Colonna' : 'New Column')}
            </DialogTitle>
          </DialogHeader>

          {editingColumn && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>{language === 'it' ? 'Tipo Contenuto' : 'Content Type'}</Label>
                <Select
                  value={editingColumn.content_type || 'links'}
                  onValueChange={(value) => setEditingColumn({ ...editingColumn, content_type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="links">Links</SelectItem>
                    <SelectItem value="text">Text</SelectItem>
                    <SelectItem value="contact">Contact</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Tabs value={activeLang} onValueChange={setActiveLang}>
                <TabsList className="w-full grid grid-cols-4">
                  <TabsTrigger value="it">IT</TabsTrigger>
                  <TabsTrigger value="en">EN</TabsTrigger>
                  <TabsTrigger value="fr">FR</TabsTrigger>
                  <TabsTrigger value="es">ES</TabsTrigger>
                </TabsList>

                {['it', 'en', 'fr', 'es'].map((lang) => (
                  <TabsContent key={lang} value={lang}>
                    <div className="space-y-2">
                      <Label>{language === 'it' ? 'Titolo Colonna' : 'Column Title'}</Label>
                      <Input
                        value={(editingColumn[`title_${lang}` as keyof typeof editingColumn] as string) || ''}
                        onChange={(e) => setEditingColumn({ ...editingColumn, [`title_${lang}`]: e.target.value })}
                      />
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setColumnDialogOpen(false)}>{t('cancel')}</Button>
                <Button onClick={handleSaveColumnClick} disabled={saving}>{t('save')}</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Link Edit Dialog */}
      <Dialog open={linkDialogOpen} onOpenChange={setLinkDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingLink?.id ? (language === 'it' ? 'Modifica Link' : 'Edit Link') : (language === 'it' ? 'Nuovo Link' : 'New Link')}
            </DialogTitle>
          </DialogHeader>

          {editingLink && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>URL</Label>
                <Input
                  value={editingLink.url || ''}
                  onChange={(e) => setEditingLink({ ...editingLink, url: e.target.value })}
                  placeholder="/pagina"
                  className="font-mono"
                />
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  checked={editingLink.is_visible ?? true}
                  onCheckedChange={(checked) => setEditingLink({ ...editingLink, is_visible: checked })}
                />
                <Label>{language === 'it' ? 'Visibile' : 'Visible'}</Label>
              </div>

              <Tabs value={activeLang} onValueChange={setActiveLang}>
                <TabsList className="w-full grid grid-cols-4">
                  <TabsTrigger value="it">IT</TabsTrigger>
                  <TabsTrigger value="en">EN</TabsTrigger>
                  <TabsTrigger value="fr">FR</TabsTrigger>
                  <TabsTrigger value="es">ES</TabsTrigger>
                </TabsList>

                {['it', 'en', 'fr', 'es'].map((lang) => (
                  <TabsContent key={lang} value={lang}>
                    <div className="space-y-2">
                      <Label>{language === 'it' ? 'Etichetta' : 'Label'}</Label>
                      <Input
                        value={(editingLink[`label_${lang}` as keyof typeof editingLink] as string) || ''}
                        onChange={(e) => setEditingLink({ ...editingLink, [`label_${lang}`]: e.target.value })}
                      />
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setLinkDialogOpen(false)}>{t('cancel')}</Button>
                <Button onClick={handleSaveLinkClick} disabled={saving}>{t('save')}</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <SaveConfirmationDialog
        open={showColumnConfirm}
        onOpenChange={setShowColumnConfirm}
        onConfirm={handleConfirmSaveColumn}
        saving={saving}
      />

      <SaveConfirmationDialog
        open={showLinkConfirm}
        onOpenChange={setShowLinkConfirm}
        onConfirm={handleConfirmSaveLink}
        saving={saving}
      />
    </div>
  );
};

export default AdminFooter;
