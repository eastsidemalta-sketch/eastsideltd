import React, { useEffect, useState } from 'react';
import { FileText, Users, Mail, Eye, EyeOff, Clock, CheckCircle, AlertCircle, BarChart3, TrendingUp, Info } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { Link } from 'react-router-dom';
import { SITE_VERSION, VERSION_HISTORY } from '@/config/version';
interface PageViewStats {
  page_path: string;
  view_count: number;
  unique_visitors: number;
}

interface DashboardStats {
  totalPages: number;
  publishedPages: number;
  draftPages: number;
  totalUsers: number;
  totalContacts: number;
  unreadContacts: number;
  totalViews: number;
  todayViews: number;
  uniqueVisitors: number;
  pageViewStats: PageViewStats[];
  recentContacts: Array<{
    id: string;
    name: string | null;
    email: string;
    subject: string | null;
    created_at: string;
    is_read: boolean | null;
  }>;
}

const translations = {
  it: {
    welcome: 'Benvenuto nel Pannello Admin',
    welcomeDesc: 'Da qui puoi gestire tutte le impostazioni del tuo sito vetrina.',
    visits: 'Visite Totali',
    todayVisits: 'Visite Oggi',
    uniqueVisitors: 'Visitatori Unici',
    published: 'Pubblicate',
    drafts: 'Bozze',
    unread: 'Non letti',
    recentMessages: 'Messaggi Recenti',
    noMessages: 'Nessun messaggio recente',
    viewAll: 'Vedi tutti',
    quickStats: 'Statistiche Rapide',
    pagesOverview: 'Panoramica Pagine',
    contactsOverview: 'Panoramica Contatti',
    pageViews: 'Visite per Pagina',
    noViews: 'Nessuna visita registrata',
    today: 'Oggi',
    yesterday: 'Ieri',
    daysAgo: 'giorni fa',
    read: 'Letti',
    views: 'visite',
    visitors: 'visitatori',
  },
  en: {
    welcome: 'Welcome to Admin Panel',
    welcomeDesc: 'From here you can manage all settings of your showcase website.',
    visits: 'Total Visits',
    todayVisits: 'Visits Today',
    uniqueVisitors: 'Unique Visitors',
    published: 'Published',
    drafts: 'Drafts',
    unread: 'Unread',
    recentMessages: 'Recent Messages',
    noMessages: 'No recent messages',
    viewAll: 'View all',
    quickStats: 'Quick Stats',
    pagesOverview: 'Pages Overview',
    contactsOverview: 'Contacts Overview',
    pageViews: 'Views per Page',
    noViews: 'No views recorded',
    today: 'Today',
    yesterday: 'Yesterday',
    daysAgo: 'days ago',
    read: 'Read',
    views: 'views',
    visitors: 'visitors',
  },
  fr: {
    welcome: 'Bienvenue dans le Panneau Admin',
    welcomeDesc: 'Depuis ici, vous pouvez gérer tous les paramètres de votre site vitrine.',
    visits: 'Visites Totales',
    todayVisits: "Visites Aujourd'hui",
    uniqueVisitors: 'Visiteurs Uniques',
    published: 'Publiées',
    drafts: 'Brouillons',
    unread: 'Non lus',
    recentMessages: 'Messages Récents',
    noMessages: 'Aucun message récent',
    viewAll: 'Voir tout',
    quickStats: 'Statistiques Rapides',
    pagesOverview: 'Aperçu des Pages',
    contactsOverview: 'Aperçu des Contacts',
    pageViews: 'Vues par Page',
    noViews: 'Aucune vue enregistrée',
    today: "Aujourd'hui",
    yesterday: 'Hier',
    daysAgo: 'jours',
    read: 'Lus',
    views: 'vues',
    visitors: 'visiteurs',
  },
  es: {
    welcome: 'Bienvenido al Panel Admin',
    welcomeDesc: 'Desde aquí puedes gestionar todas las configuraciones de tu sitio web.',
    visits: 'Visitas Totales',
    todayVisits: 'Visitas Hoy',
    uniqueVisitors: 'Visitantes Únicos',
    published: 'Publicadas',
    drafts: 'Borradores',
    unread: 'No leídos',
    recentMessages: 'Mensajes Recientes',
    noMessages: 'No hay mensajes recientes',
    viewAll: 'Ver todos',
    quickStats: 'Estadísticas Rápidas',
    pagesOverview: 'Resumen de Páginas',
    contactsOverview: 'Resumen de Contactos',
    pageViews: 'Visitas por Página',
    noViews: 'No hay visitas registradas',
    today: 'Hoy',
    yesterday: 'Ayer',
    daysAgo: 'días',
    read: 'Leídos',
    views: 'visitas',
    visitors: 'visitantes',
  },
};

const AdminDashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const [stats, setStats] = useState<DashboardStats>({
    totalPages: 0,
    publishedPages: 0,
    draftPages: 0,
    totalUsers: 0,
    totalContacts: 0,
    unreadContacts: 0,
    totalViews: 0,
    todayViews: 0,
    uniqueVisitors: 0,
    pageViewStats: [],
    recentContacts: [],
  });
  const [loading, setLoading] = useState(true);

  const tr = (key: keyof typeof translations.it) => {
    return translations[language as keyof typeof translations]?.[key] || translations.en[key];
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch pages stats
      const { data: pages } = await supabase.from('pages').select('id, is_published');
      const totalPages = pages?.length || 0;
      const publishedPages = pages?.filter(p => p.is_published).length || 0;
      const draftPages = totalPages - publishedPages;

      // Fetch users count (excluding super_admin)
      const { data: users } = await supabase.from('profiles').select('id');
      const { data: superAdmins } = await supabase.from('user_roles').select('user_id').eq('role', 'super_admin');
      const superAdminIds = superAdmins?.map(sa => sa.user_id) || [];
      const totalUsers = users?.filter(u => !superAdminIds.includes(u.id)).length || 0;

      // Fetch contacts stats
      const { data: contacts } = await supabase
        .from('contact_submissions')
        .select('id, name, email, subject, created_at, is_read')
        .order('created_at', { ascending: false });
      
      const totalContacts = contacts?.length || 0;
      const unreadContacts = contacts?.filter(c => !c.is_read).length || 0;
      const recentContacts = contacts?.slice(0, 5) || [];

      // Fetch page views stats
      const { data: allViews } = await supabase
        .from('page_views')
        .select('id, page_path, visitor_id, created_at');

      const totalViews = allViews?.length || 0;
      
      // Today's views
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayViews = allViews?.filter(v => new Date(v.created_at) >= today).length || 0;

      // Unique visitors
      const uniqueVisitorIds = new Set(allViews?.map(v => v.visitor_id).filter(Boolean));
      const uniqueVisitors = uniqueVisitorIds.size;

      // Views per page
      const pageViewsMap = new Map<string, { views: number; visitors: Set<string> }>();
      allViews?.forEach(view => {
        const existing = pageViewsMap.get(view.page_path) || { views: 0, visitors: new Set<string>() };
        existing.views++;
        if (view.visitor_id) existing.visitors.add(view.visitor_id);
        pageViewsMap.set(view.page_path, existing);
      });

      const pageViewStats: PageViewStats[] = Array.from(pageViewsMap.entries())
        .map(([page_path, data]) => ({
          page_path,
          view_count: data.views,
          unique_visitors: data.visitors.size,
        }))
        .sort((a, b) => b.view_count - a.view_count)
        .slice(0, 10);

      setStats({
        totalPages,
        publishedPages,
        draftPages,
        totalUsers,
        totalContacts,
        unreadContacts,
        totalViews,
        todayViews,
        uniqueVisitors,
        pageViewStats,
        recentContacts,
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return tr('today');
    if (diffDays === 1) return tr('yesterday');
    return `${diffDays} ${tr('daysAgo')}`;
  };

  const getPageName = (path: string) => {
    if (path === '/') return 'Home';
    return path.replace(/^\//, '').replace(/-/g, ' ').replace(/\//g, ' > ');
  };

  const mainStats = [
    { icon: <Eye className="w-5 h-5" />, label: tr('visits'), value: stats.totalViews.toString() },
    { icon: <TrendingUp className="w-5 h-5" />, label: tr('todayVisits'), value: stats.todayViews.toString(), highlight: stats.todayViews > 0 },
    { icon: <Users className="w-5 h-5" />, label: tr('uniqueVisitors'), value: stats.uniqueVisitors.toString() },
    { icon: <AlertCircle className="w-5 h-5" />, label: tr('unread'), value: stats.unreadContacts.toString(), highlight: stats.unreadContacts > 0, isWarning: true },
  ];

  if (loading) {
    return (
      <div className="animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">{t('dashboard')}</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card-elevated p-6 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg w-9 h-9" />
                <div>
                  <div className="h-6 bg-muted rounded w-12 mb-1" />
                  <div className="h-4 bg-muted rounded w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-display font-bold text-foreground mb-6">{t('dashboard')}</h1>
      
      {/* Main Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {mainStats.map((stat, index) => (
          <div key={index} className={`card-elevated p-6 ${stat.highlight && stat.isWarning ? 'ring-2 ring-destructive/50' : stat.highlight ? 'ring-2 ring-green-500/50' : ''}`}>
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.highlight && stat.isWarning ? 'bg-destructive/10 text-destructive' : stat.highlight ? 'bg-green-500/10 text-green-600' : 'bg-primary/10 text-primary'}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Page Views Stats */}
      <div className="card-elevated p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          {tr('pageViews')}
        </h2>
        
        {stats.pageViewStats.length > 0 ? (
          <div className="space-y-3">
            {stats.pageViewStats.map((page, index) => {
              const maxViews = stats.pageViewStats[0]?.view_count || 1;
              const percentage = (page.view_count / maxViews) * 100;
              
              return (
                <div key={page.page_path} className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium capitalize truncate max-w-[60%]">
                      {getPageName(page.page_path)}
                    </span>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{page.view_count} {tr('views')}</span>
                      <span className="text-xs">({page.unique_visitors} {tr('visitors')})</span>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm text-center py-8">{tr('noViews')}</p>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Pages Overview */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            {tr('pagesOverview')}
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-green-500" />
                <span className="text-sm">{tr('published')}</span>
              </div>
              <span className="font-semibold text-green-600">{stats.publishedPages}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                <EyeOff className="w-4 h-4 text-amber-500" />
                <span className="text-sm">{tr('drafts')}</span>
              </div>
              <span className="font-semibold text-amber-600">{stats.draftPages}</span>
            </div>
            {/* Progress bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>{tr('published')}</span>
                <span>{stats.totalPages > 0 ? Math.round((stats.publishedPages / stats.totalPages) * 100) : 0}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-500"
                  style={{ width: `${stats.totalPages > 0 ? (stats.publishedPages / stats.totalPages) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contacts Overview */}
        <div className="card-elevated p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Mail className="w-5 h-5 text-primary" />
            {tr('contactsOverview')}
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-sm">{tr('read')}</span>
              </div>
              <span className="font-semibold text-green-600">{stats.totalContacts - stats.unreadContacts}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-destructive" />
                <span className="text-sm">{tr('unread')}</span>
              </div>
              <span className="font-semibold text-destructive">{stats.unreadContacts}</span>
            </div>
            {/* Progress bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>{tr('read')}</span>
                <span>{stats.totalContacts > 0 ? Math.round(((stats.totalContacts - stats.unreadContacts) / stats.totalContacts) * 100) : 0}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-500"
                  style={{ width: `${stats.totalContacts > 0 ? ((stats.totalContacts - stats.unreadContacts) / stats.totalContacts) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Messages */}
      <div className="card-elevated p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            {tr('recentMessages')}
          </h2>
          <Link to="/admin/contatti" className="text-sm text-primary hover:underline">
            {tr('viewAll')} →
          </Link>
        </div>
        
        {stats.recentContacts.length > 0 ? (
          <div className="space-y-3">
            {stats.recentContacts.map((contact) => (
              <div 
                key={contact.id} 
                className={`p-3 rounded-lg border transition-colors ${
                  contact.is_read ? 'bg-muted/30 border-border' : 'bg-primary/5 border-primary/20'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm truncate">
                        {contact.name || contact.email}
                      </p>
                      {!contact.is_read && (
                        <span className="px-2 py-0.5 text-xs bg-destructive/10 text-destructive rounded-full">
                          {language === 'it' ? 'Nuovo' : language === 'fr' ? 'Nouveau' : language === 'es' ? 'Nuevo' : 'New'}
                        </span>
                      )}
                    </div>
                    {contact.subject && (
                      <p className="text-sm text-muted-foreground truncate">{contact.subject}</p>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatDate(contact.created_at)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm text-center py-8">{tr('noMessages')}</p>
        )}
      </div>

      {/* Welcome Card */}
      <div className="card-elevated p-6">
        <h2 className="text-lg font-semibold mb-2">{tr('welcome')}</h2>
        <p className="text-muted-foreground">{tr('welcomeDesc')}</p>
      </div>

      {/* Version Info */}
      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <Info className="w-3 h-3" />
        <span>
          {language === 'it' ? 'Versione sito' : 'Site version'}: <strong>{SITE_VERSION}</strong>
          {VERSION_HISTORY[0]?.date && ` (${VERSION_HISTORY[0].date})`}
        </span>
      </div>
    </div>
  );
};

export default AdminDashboard;
