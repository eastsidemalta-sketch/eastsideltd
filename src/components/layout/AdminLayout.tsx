import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Settings,
  Users,
  FileText,
  Mail,
  Share2,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Globe,
  ExternalLink,
  Palette,
  PanelTop,
  PanelBottom,
  UserCheck,
  History,
  FileCheck,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Language } from '@/i18n/translations';
import 'flag-icons/css/flag-icons.min.css';

const languageFlags: Record<Language, { code: string; name: string }> = {
  it: { code: 'it', name: 'Italiano' },
  en: { code: 'gb', name: 'English' },
  fr: { code: 'fr', name: 'Français' },
  es: { code: 'es', name: 'Español' },
};

interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
}

// Helper function to get initials from first and last name
const getInitials = (firstName: string | null, lastName: string | null): string => {
  const first = firstName?.trim()?.[0] || '';
  const last = lastName?.trim()?.[0] || '';
  if (first && last) return (first + last).toUpperCase();
  if (first) return first.toUpperCase();
  if (last) return last.toUpperCase();
  return 'U';
};

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [userFirstName, setUserFirstName] = useState<string | null>(null);
  const [userLastName, setUserLastName] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, user, userRole, isAdmin, isSuperAdmin, isImpersonating, impersonatedUser, stopImpersonation, realUserRole } = useAuth();
  const { t, language, setLanguage, availableLanguages } = useLanguage();

  // Fetch user profile to get first_name and last_name
  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.id) {
        const { data } = await supabase
          .from('profiles')
          .select('first_name, last_name')
          .eq('id', user.id)
          .single();
        
        if (data) {
          setUserFirstName(data.first_name);
          setUserLastName(data.last_name);
        }
      }
    };
    fetchProfile();
  }, [user?.id]);

  // Check if user can access specific features based on role
  const canAccessPages = userRole === 'editor' || isAdmin;
  const canAccessSettings = isAdmin;
  const canAccessAccounts = isAdmin;
  const canAccessSocial = isAdmin;

  // Build nav items based on permissions - ordered: Dashboard, Settings, Pages, Accounts, Contacts
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: t('dashboard'), path: '/admin' },
  ];

  // Settings - accessible to admin, super_admin
  if (canAccessSettings) {
    navItems.push({ icon: <Settings className="w-5 h-5" />, label: t('settings'), path: '/admin/impostazioni' });
  }

  // Pages - accessible to editor, admin, super_admin
  if (canAccessPages) {
    navItems.push({ icon: <FileText className="w-5 h-5" />, label: t('pages'), path: '/admin/pagine' });
  }

  // Accounts - accessible to admin, super_admin
  if (canAccessAccounts) {
    navItems.push({ icon: <Users className="w-5 h-5" />, label: t('accounts'), path: '/admin/account' });
  }

  // Contacts - accessible to all roles (viewer, editor, admin, super_admin)
  navItems.push({ icon: <Mail className="w-5 h-5" />, label: t('contacts'), path: '/admin/contatti' });

  // Social - accessible to admin, super_admin
  if (canAccessSocial) {
    navItems.push({ icon: <Share2 className="w-5 h-5" />, label: t('social'), path: '/admin/social' });
  }

  // Templates - accessible to admin, super_admin
  if (isAdmin) {
    navItems.push({ icon: <Palette className="w-5 h-5" />, label: 'Template', path: '/admin/template' });
  }

  // Header - accessible to admin, super_admin
  if (isAdmin) {
    navItems.push({ icon: <PanelTop className="w-5 h-5" />, label: 'Header', path: '/admin/header' });
  }

  // Footer - accessible to admin, super_admin
  if (isAdmin) {
    navItems.push({ icon: <PanelBottom className="w-5 h-5" />, label: 'Footer', path: '/admin/footer' });
  }

  // Legal pages - accessible to admin, super_admin (link to pages editor)
  if (isAdmin) {
    navItems.push({ icon: <FileCheck className="w-5 h-5" />, label: language === 'it' ? 'Condizioni Generali' : 'Terms', path: '/admin/pagine?edit=condizioni-generali' });
    navItems.push({ icon: <Shield className="w-5 h-5" />, label: 'Privacy', path: '/admin/pagine?edit=privacy' });
  }

  // Changelog - accessible only to super_admin
  if (isSuperAdmin) {
    navItems.push({ icon: <History className="w-5 h-5" />, label: language === 'it' ? 'Versione sito' : 'Site Version', path: '/admin/changelog' });
  }

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const isActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <Link to="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold text-sm">
              {getInitials(userFirstName, userLastName)}
            </span>
          </div>
          {sidebarOpen && (
            <span className="font-display font-semibold text-lg">Admin</span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setMobileSidebarOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
              isActive(item.path)
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }`}
          >
            {item.icon}
            {sidebarOpen && (
              <>
                <span className="flex-1 text-sm font-medium">{item.label}</span>
                {isActive(item.path) && <ChevronRight className="w-4 h-4" />}
              </>
            )}
          </Link>
        ))}
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-sidebar-border">
        {sidebarOpen && (
          <Link
            to="/admin/profilo"
            onClick={() => setMobileSidebarOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 mb-2 ${
              isActive('/admin/profilo')
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-sm font-medium">{user?.email}</span>
          </Link>
        )}
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground/70 hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <LogOut className="w-5 h-5" />
          {sidebarOpen && <span className="text-sm font-medium">{t('logout')}</span>}
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Impersonation Banner */}
      {isImpersonating && impersonatedUser && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-amber-500 text-amber-950 px-4 py-2 flex items-center justify-center gap-4">
          <UserCheck className="w-5 h-5" />
          <span className="font-medium">
            {language === 'it' 
              ? `Stai visualizzando come: ${impersonatedUser.full_name || impersonatedUser.email} (${impersonatedUser.role})`
              : `Viewing as: ${impersonatedUser.full_name || impersonatedUser.email} (${impersonatedUser.role})`
            }
          </span>
          <Button
            size="sm"
            variant="secondary"
            onClick={stopImpersonation}
            className="bg-amber-100 hover:bg-amber-200 text-amber-950"
          >
            {language === 'it' ? 'Esci dalla simulazione' : 'Exit impersonation'}
          </Button>
        </div>
      )}
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed left-0 h-full bg-sidebar transition-all duration-300 z-40 ${
          sidebarOpen ? 'w-64' : 'w-20'
        } ${isImpersonating ? 'top-10' : 'top-0'}`}
      >
        <SidebarContent />
        
        {/* Toggle button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 w-6 h-6 bg-sidebar rounded-full border border-sidebar-border flex items-center justify-center hover:bg-sidebar-accent transition-colors"
        >
          <ChevronRight className={`w-4 h-4 text-sidebar-foreground transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-foreground/50 z-40"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed left-0 h-full w-64 bg-sidebar z-50 transform transition-transform duration-300 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isImpersonating ? 'top-10' : 'top-0'}`}
      >
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'} ${isImpersonating ? 'pt-10' : ''}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-lg border-b border-border">
          <div className="flex items-center justify-between h-16 px-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-muted rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex-1" />

            <div className="flex items-center gap-2">
              {/* Visit Site Button */}
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => window.open('/', '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {language === 'it' ? 'Visita il sito' : 'Visit site'}
                </span>
              </Button>

              {/* Language Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 px-2 focus-visible:ring-0 focus-visible:ring-offset-0"
                  >
                    <span className={`fi fi-${languageFlags[language].code}`} style={{ fontSize: '1.25rem' }}></span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[160px]">
                  {availableLanguages.map((lang) => (
                    <DropdownMenuItem
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`flex items-center gap-3 cursor-pointer ${language === lang ? 'bg-accent/10' : ''}`}
                    >
                      <span className={`fi fi-${languageFlags[lang].code}`} style={{ fontSize: '1.25rem' }}></span>
                      <span>{languageFlags[lang].name}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
