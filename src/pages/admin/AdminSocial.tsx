import React, { useState, useEffect } from 'react';
import { Save, GripVertical, Eye, EyeOff, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  is_visible: boolean;
  display_order: number;
}

const platformIcons: Record<string, React.ReactNode> = {
  facebook: <Facebook className="w-5 h-5" />,
  instagram: <Instagram className="w-5 h-5" />,
  tiktok: <span className="font-bold text-sm">TT</span>,
  x: <Twitter className="w-5 h-5" />,
  linkedin: <Linkedin className="w-5 h-5" />,
};

const platformNames: Record<string, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  x: 'X (Twitter)',
  linkedin: 'LinkedIn',
};

const AdminSocial: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const { data, error } = await supabase
        .from('social_links')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setLinks(data || []);
    } catch (error) {
      console.error('Error fetching social links:', error);
      toast({
        title: t('error'),
        description: language === 'it' ? 'Errore nel caricamento dei link social' : 'Error loading social links',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const updateLink = (id: string, field: keyof SocialLink, value: string | boolean | number) => {
    setLinks(links.map(link => 
      link.id === id ? { ...link, [field]: value } : link
    ));
  };

  const handleSave = async () => {
    setSaving(true);

    try {
      for (const link of links) {
        const { error } = await supabase
          .from('social_links')
          .update({
            url: link.url,
            is_visible: link.is_visible,
            display_order: link.display_order,
          })
          .eq('id', link.id);

        if (error) throw error;
      }

      toast({
        title: t('success'),
        description: language === 'it' ? 'Link social salvati con successo' : 'Social links saved successfully'
      });
    } catch (error) {
      console.error('Error saving social links:', error);
      toast({
        title: t('error'),
        description: language === 'it' ? 'Errore nel salvataggio' : 'Error saving',
        variant: 'destructive'
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="animate-pulse">{t('loading')}</div>;
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">{t('social')}</h1>
        <Button onClick={handleSave} disabled={saving} className="btn-primary gap-2">
          <Save className="w-4 h-4" />
          {saving ? t('loading') : t('save')}
        </Button>
      </div>

      <div className="card-elevated p-6">
        <p className="text-sm text-muted-foreground mb-6">
          {language === 'it' 
            ? 'Configura i tuoi link ai social media. I link visibili appariranno nel footer del sito.'
            : language === 'fr'
            ? 'Configurez vos liens vers les réseaux sociaux. Les liens visibles apparaîtront dans le pied de page du site.'
            : language === 'es'
            ? 'Configura tus enlaces a redes sociales. Los enlaces visibles aparecerán en el pie de página del sitio.'
            : 'Configure your social media links. Visible links will appear in the site footer.'}
        </p>

        <div className="space-y-4">
          {links.map((link, index) => (
            <div
              key={link.id}
              className={`flex items-center gap-4 p-4 rounded-lg border transition-all ${
                link.is_visible ? 'border-primary/30 bg-primary/5' : 'border-border bg-muted/30'
              }`}
            >
              {/* Drag handle */}
              <div className="text-muted-foreground cursor-grab">
                <GripVertical className="w-5 h-5" />
              </div>

              {/* Platform Icon */}
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                link.is_visible ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {platformIcons[link.platform] || link.platform[0].toUpperCase()}
              </div>

              {/* Platform Name & URL */}
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium mb-1 block">
                  {platformNames[link.platform] || link.platform}
                </Label>
                <Input
                  value={link.url}
                  onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                  placeholder={`https://${link.platform}.com/...`}
                  className="input-styled"
                />
              </div>

              {/* Visibility Toggle */}
              <div className="flex items-center gap-2">
                <Switch
                  checked={link.is_visible}
                  onCheckedChange={(checked) => updateLink(link.id, 'is_visible', checked)}
                />
                <span className="text-sm text-muted-foreground w-16">
                  {link.is_visible 
                    ? (language === 'it' ? 'Visibile' : 'Visible')
                    : (language === 'it' ? 'Nascosto' : 'Hidden')}
                </span>
              </div>

              {/* Preview Link */}
              {link.url && link.url.startsWith('http') && (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          ))}
        </div>

        {links.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            {language === 'it' ? 'Nessun link social configurato' : 'No social links configured'}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSocial;
