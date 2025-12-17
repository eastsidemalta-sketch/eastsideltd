import React, { useState } from 'react';
import { ExternalLink, Sparkles, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

interface Template {
  id: string;
  name: string;
  slug: string;
  category: string;
  remixes: number;
  previewUrl: string;
  imageUrl: string;
}

const templates: Template[] = [
  {
    id: '1',
    name: 'Sorare Basic',
    slug: 'sorare-basic',
    category: 'Website',
    remixes: 6196,
    previewUrl: 'https://sorare-basic.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/90e6fac8-42f3-4be6-b0a2-06c373a871b1/id-preview-ba76a0c3--2cfc3c5b-6a28-4404-a9cf-c304d5ab54fc.lovable.app-1764661188018.png'
  },
  {
    id: '2',
    name: 'Contentfarm Video Agency',
    slug: 'contentfarm-video-agency',
    category: 'Website',
    remixes: 4353,
    previewUrl: 'https://contentfarm-video-agency.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/aae4b86f-40e5-4a57-8811-16de79d85336/id-preview-30281bf3--a71ac785-83ee-4555-8d1f-29887d28ae76.lovable.app-1764939380888.png'
  },
  {
    id: '3',
    name: 'Rest Recovery Wellness',
    slug: 'restrecoverywellness',
    category: 'Website',
    remixes: 3101,
    previewUrl: 'https://restrecoverywellness.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/a32404b7-461d-4ab0-91eb-a4ac6cf5c95d/id-preview-596cfd60--be2b6496-4d2c-45db-818f-6fb03f2dfd6e.lovable.app-1764768307794.png'
  },
  {
    id: '4',
    name: 'Mamut Rebuild Project',
    slug: 'mamut-rebuild-project',
    category: 'Website',
    remixes: 2022,
    previewUrl: 'https://mamut-rebuild-project.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/9dd0133e-2351-46d1-a0b7-067d26a17a44/id-preview-7996d003--4846b0c9-54fd-471b-8374-96ba5ce53cb9.lovable.app-1765813397230.png'
  },
  {
    id: '5',
    name: 'MicCoach Lab',
    slug: 'miccoach-lab',
    category: 'Personal',
    remixes: 1128,
    previewUrl: 'https://miccoach-lab.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/9a21f54f-6ed5-4762-a00a-d2bec54d2517/id-preview-71e406ab--0f21af4b-5014-4c20-b214-77321460a1cd.lovable.app-1765061115923.png'
  },
  {
    id: '6',
    name: 'Superscale Lovable Guide',
    slug: 'superscale-lovable-guide',
    category: 'Website',
    remixes: 197,
    previewUrl: 'https://superscale-lovable-guide.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/34bc30f9-de0e-4179-ab31-f3c262122467/id-preview-c76a3a9f--5ba1d3b9-a832-47c3-8ff8-0eec14fae5c8.lovable.app-1752677293174.png'
  },
  {
    id: '7',
    name: 'Vibium Network',
    slug: 'vibium-network',
    category: 'B2B App',
    remixes: 160,
    previewUrl: 'https://vibium-network.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/eae331d9-eb9a-4bd9-a7eb-4099529030de/id-preview-1f79249b--0d2fc856-7085-4069-a647-35fffea239b9.lovable.app-1754360865575.png'
  },
  {
    id: '8',
    name: 'Live Brewed Experiences',
    slug: 'live-brewed-experiences',
    category: 'Website',
    remixes: 29,
    previewUrl: 'https://live-brewed-experiences.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/95b37d12-bb04-4d42-8bc3-b89c7f4e19dc/id-preview-33b7a8e3--fa3cfbb3-74e7-4d69-bee8-91630445bff9.lovable.app-1761564790495.png'
  },
  {
    id: '9',
    name: 'Hai Home Batam',
    slug: 'haihomebatam',
    category: 'Website',
    remixes: 17,
    previewUrl: 'https://haihomebatam.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/6fd23714-bd96-4259-8e99-a534486cb64a/id-preview-99ae0c33--46788fe2-1157-4fdf-a5c6-e9563a0ce4c0.lovable.app-1756614557513.png'
  },
  {
    id: '10',
    name: 'MNA Gateway',
    slug: 'mnagateway',
    category: 'Website',
    remixes: 15,
    previewUrl: 'https://mnagateway.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/630f7b40-3299-4a79-9d75-202913060bd2/id-preview-47a35842--29d8c219-55d2-4583-86ad-944030268bcf.lovable.app-1765299870776.png'
  },
  {
    id: '11',
    name: 'AI Spark Toolkit Guide',
    slug: 'ai-spark-toolkit-guide',
    category: 'Website',
    remixes: 11,
    previewUrl: 'https://ai-spark-toolkit-guide.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/518ca5c5-9aef-4b65-9522-cfcdeb6d89bb/id-preview-fd25d73b--b39cd442-a691-46a7-b62b-faf8c346904d.lovable.app-1764575751841.png'
  },
  {
    id: '12',
    name: 'Lightswitch Landing Page',
    slug: 'lightswitch-landing-page',
    category: 'Website',
    remixes: 8,
    previewUrl: 'https://lightswitch-landing-page.lovable.app',
    imageUrl: 'https://screenshot2.lovable.dev/878a0a58-b6be-4b37-9b6e-516b9dca3104/id-preview-de0730e5--90163a95-1147-468f-b1a9-c24f0832c4d1.lovable.app-1761667175022.png'
  }
];

const AdminTemplates: React.FC = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const { isSuperAdmin } = useAuth();
  const [filter, setFilter] = useState<string>('all');

  const categories = ['all', ...new Set(templates.map(t => t.category))];
  
  const filteredTemplates = filter === 'all' 
    ? templates 
    : templates.filter(t => t.category === filter);

  const handleRemix = (slug: string) => {
    window.open(`https://lovable.dev/projects/featured?remix=${slug}`, '_blank');
  };

  const handlePreview = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            {language === 'it' ? 'Template Gratuiti' : 'Free Templates'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'it' 
              ? 'Esplora i template più popolari della community Lovable'
              : 'Explore the most popular templates from Lovable community'}
          </p>
        </div>
        <Button 
          onClick={() => window.open('https://lovable.dev/projects/featured', '_blank')}
          className="gap-2"
        >
          <ExternalLink className="w-4 h-4" />
          {language === 'it' ? 'Vedi tutti' : 'View all'}
        </Button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map((category) => (
          <Button
            key={category}
            variant={filter === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(category)}
          >
            {category === 'all' 
              ? (language === 'it' ? 'Tutti' : 'All')
              : category}
          </Button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="relative aspect-video overflow-hidden bg-muted">
              <img 
                src={template.imageUrl} 
                alt={template.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Button 
                  size="sm" 
                  variant="secondary"
                  onClick={() => handlePreview(template.previewUrl)}
                  className="gap-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  Preview
                </Button>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground line-clamp-1">{template.name}</h3>
                <Badge variant="secondary" className="shrink-0 text-xs">
                  {template.category}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {template.remixes.toLocaleString()} {language === 'it' ? 'remix' : 'remixes'}
              </p>
            </CardContent>
            {isSuperAdmin && (
              <CardFooter className="p-4 pt-0">
                <Button 
                  onClick={() => handleRemix(template.slug)}
                  className="w-full gap-2"
                  variant="outline"
                >
                  <Copy className="w-4 h-4" />
                  {language === 'it' ? 'Usa Template' : 'Use Template'}
                </Button>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>

      {/* Info Box - Solo per Super Admin */}
      {isSuperAdmin && (
        <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                {language === 'it' ? 'Come usare i template' : 'How to use templates'}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {language === 'it' 
                  ? 'Clicca su "Usa Template" per aprire Lovable e creare una copia del progetto. Potrai personalizzarlo liberamente con il tuo contenuto e design.'
                  : 'Click "Use Template" to open Lovable and create a copy of the project. You can freely customize it with your own content and design.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTemplates;
