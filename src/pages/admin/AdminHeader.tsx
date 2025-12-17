import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, GripVertical, Eye, EyeOff, Globe, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import SaveConfirmationDialog from '@/components/admin/SaveConfirmationDialog';

interface HeaderSettings {
  id: string;
  show_language_selector: boolean;
  logo_url: string | null;
}

interface MenuItem {
  id: string;
  label_it: string;
  label_en: string | null;
  label_fr: string | null;
  label_es: string | null;
  url: string;
  display_order: number;
  is_visible: boolean;
}

const emptyMenuItem: Omit<MenuItem, 'id'> = {
  label_it: '',
  label_en: '',
  label_fr: '',
  label_es: '',
  url: '',
  display_order: 0,
  is_visible: true,
};

const AdminHeader: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [settings, setSettings] = useState<HeaderSettings | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<MenuItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [activeLang, setActiveLang] = useState<string>('it');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [settingsRes, itemsRes] = await Promise.all([
        supabase.from('header_settings').select('*').single(),
        supabase.from('header_menu_items').select('*').order('display_order')
      ]);

      if (settingsRes.data) setSettings(settingsRes.data);
      if (itemsRes.data) setMenuItems(itemsRes.data);
    } catch (error) {
      console.error('Error fetching header data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (field: string, value: boolean | string) => {
    if (!settings) return;
    try {
      const { error } = await supabase
        .from('header_settings')
        .update({ [field]: value })
        .eq('id', settings.id);

      if (error) throw error;
      setSettings({ ...settings, [field]: value });
      toast({ title: t('success'), description: language === 'it' ? 'Impostazioni aggiornate' : 'Settings updated' });
    } catch (error) {
      console.error('Error updating settings:', error);
      toast({ title: t('error'), variant: 'destructive' });
    }
  };

  const handleSaveClick = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirmSave = async () => {
    if (!editingItem || !editingItem.label_it || !editingItem.url) return;
    setSaving(true);
    setShowConfirmDialog(false);

    try {
      if (editingItem.id) {
        const { error } = await supabase
          .from('header_menu_items')
          .update({
            label_it: editingItem.label_it,
            label_en: editingItem.label_en,
            label_fr: editingItem.label_fr,
            label_es: editingItem.label_es,
            url: editingItem.url,
            display_order: editingItem.display_order,
            is_visible: editingItem.is_visible,
          })
          .eq('id', editingItem.id);
        if (error) throw error;
      } else {
        const maxOrder = Math.max(...menuItems.map(i => i.display_order), 0);
        const { error } = await supabase
          .from('header_menu_items')
          .insert({
            label_it: editingItem.label_it,
            label_en: editingItem.label_en,
            label_fr: editingItem.label_fr,
            label_es: editingItem.label_es,
            url: editingItem.url,
            display_order: maxOrder + 1,
            is_visible: editingItem.is_visible ?? true,
          });
        if (error) throw error;
      }

      toast({ title: t('success'), description: language === 'it' ? 'Voce menu salvata' : 'Menu item saved' });
      setDialogOpen(false);
      setEditingItem(null);
      fetchData();
    } catch (error: any) {
      console.error('Error saving menu item:', error);
      toast({ title: t('error'), description: error.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(language === 'it' ? 'Eliminare questa voce?' : 'Delete this item?')) return;
    try {
      const { error } = await supabase.from('header_menu_items').delete().eq('id', id);
      if (error) throw error;
      toast({ title: t('success'), description: language === 'it' ? 'Voce eliminata' : 'Item deleted' });
      fetchData();
    } catch (error) {
      console.error('Error deleting item:', error);
      toast({ title: t('error'), variant: 'destructive' });
    }
  };

  const toggleVisibility = async (item: MenuItem) => {
    try {
      const { error } = await supabase
        .from('header_menu_items')
        .update({ is_visible: !item.is_visible })
        .eq('id', item.id);
      if (error) throw error;
      fetchData();
    } catch (error) {
      console.error('Error toggling visibility:', error);
    }
  };

  const openEditor = (item?: MenuItem) => {
    setEditingItem(item ? { ...item } : { ...emptyMenuItem });
    setActiveLang('it');
    setDialogOpen(true);
  };

  const updateField = (field: string, value: string | number | boolean) => {
    if (!editingItem) return;
    setEditingItem({ ...editingItem, [field]: value });
  };

  if (loading) {
    return <div className="animate-pulse">{t('loading')}</div>;
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-foreground">Header</h1>
      </div>

      {/* Settings Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            {language === 'it' ? 'Impostazioni Header' : 'Header Settings'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>{language === 'it' ? 'Selettore Lingua' : 'Language Selector'}</Label>
              <p className="text-sm text-muted-foreground">
                {language === 'it' ? 'Mostra le bandiere per cambiare lingua' : 'Show flags to change language'}
              </p>
            </div>
            <Switch
              checked={settings?.show_language_selector ?? true}
              onCheckedChange={(checked) => updateSettings('show_language_selector', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Menu Items Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Menu className="w-5 h-5" />
            {language === 'it' ? 'Voci Menu' : 'Menu Items'}
          </CardTitle>
          <Button onClick={() => openEditor()} size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            {language === 'it' ? 'Aggiungi' : 'Add'}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {menuItems.map((item, index) => (
              <div
                key={item.id}
                className={`flex items-center gap-3 p-3 rounded-lg border ${item.is_visible ? 'bg-background' : 'bg-muted/50 opacity-60'}`}
              >
                <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
                <span className="text-sm font-mono text-muted-foreground w-6">{index + 1}</span>
                <div className="flex-1">
                  <p className="font-medium">{item[`label_${language}` as keyof MenuItem] as string || item.label_it}</p>
                  <p className="text-sm text-muted-foreground">{item.url}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => toggleVisibility(item)}>
                  {item.is_visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => openEditor(item)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} className="text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            {menuItems.length === 0 && (
              <p className="text-center text-muted-foreground py-4">
                {language === 'it' ? 'Nessuna voce menu' : 'No menu items'}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingItem?.id
                ? (language === 'it' ? 'Modifica Voce' : 'Edit Item')
                : (language === 'it' ? 'Nuova Voce' : 'New Item')}
            </DialogTitle>
          </DialogHeader>

          {editingItem && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>URL</Label>
                <Input
                  value={editingItem.url || ''}
                  onChange={(e) => updateField('url', e.target.value)}
                  placeholder="/pagina"
                  className="font-mono"
                />
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  checked={editingItem.is_visible ?? true}
                  onCheckedChange={(checked) => updateField('is_visible', checked)}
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
                        value={(editingItem[`label_${lang}` as keyof typeof editingItem] as string) || ''}
                        onChange={(e) => updateField(`label_${lang}`, e.target.value)}
                        placeholder={lang === 'it' ? 'Home' : ''}
                      />
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>{t('cancel')}</Button>
                <Button onClick={handleSaveClick} disabled={saving}>{t('save')}</Button>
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
    </div>
  );
};

export default AdminHeader;
