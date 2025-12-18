import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// Layouts
import { FrontendLayout } from "@/components/layout/FrontendLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";

// Frontend Pages
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import WebDevelopmentPage from "@/pages/WebDevelopmentPage";
import DigitalMarketingPage from "@/pages/DigitalMarketingPage";
import ContactPage from "@/pages/ContactPage";
import PagesListPage from "@/pages/PagesListPage";
import DynamicPage from "@/pages/DynamicPage";
import TermsPage from "@/pages/TermsPage";
import PrivacyPage from "@/pages/PrivacyPage";
import AuthPage from "@/pages/AuthPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import NotFound from "@/pages/NotFound";

// Admin Pages
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminSettings from "@/pages/admin/AdminSettings";
import AdminAccounts from "@/pages/admin/AdminAccounts";
import AdminPages from "@/pages/admin/AdminPages";
import AdminContacts from "@/pages/admin/AdminContacts";
import AdminContactSettings from "@/pages/admin/AdminContactSettings";
import AdminSocial from "@/pages/admin/AdminSocial";
import AdminProfile from "@/pages/admin/AdminProfile";
import AdminTemplates from "@/pages/admin/AdminTemplates";
import AdminHeader from "@/pages/admin/AdminHeader";
import AdminFooter from "@/pages/admin/AdminFooter";
import AdminChangelog from "@/pages/admin/AdminChangelog";

const queryClient = new QueryClient();

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Caricamento...</div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/accesso" replace />;
  }
  
  return <>{children}</>;
};

// Role-based route protection
const RoleProtectedRoute: React.FC<{ 
  children: React.ReactNode; 
  allowedRoles: string[];
}> = ({ children, allowedRoles }) => {
  const { userRole, loading, isAdmin } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Caricamento...</div>
      </div>
    );
  }
  
  // Super admin and admin have access to everything
  if (isAdmin) {
    return <>{children}</>;
  }
  
  // Check if user's role is in the allowed roles
  if (userRole && allowedRoles.includes(userRole)) {
    return <>{children}</>;
  }
  
  // Show access denied message
  return <AccessDenied />;
};

const AccessDenied: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
        <svg className="w-8 h-8 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h1 className="text-2xl font-display font-bold text-foreground mb-2">Accesso Negato</h1>
      <p className="text-muted-foreground text-center mb-6 max-w-md">
        Non hai i permessi necessari per accedere a questa sezione. Contatta un amministratore se ritieni di aver bisogno di accesso.
      </p>
      <button
        onClick={() => navigate('/admin')}
        className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
      >
        Torna alla Dashboard
      </button>
    </div>
  );
};

const AppRoutes = () => {
  const AdminRouteTree = () => (
    <ProtectedRoute>
      <AdminLayout />
    </ProtectedRoute>
  );

  return (
    <Routes>
      {/* Frontend Routes */}
      <Route element={<FrontendLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/chi-siamo" element={<AboutPage />} />
        <Route path="/servizi" element={<ServicesPage />} />
        <Route path="/sviluppo-web" element={<WebDevelopmentPage />} />
        <Route path="/marketing-digitale" element={<DigitalMarketingPage />} />
        <Route path="/pagine" element={<PagesListPage />} />
        <Route path="/pagina/:slug" element={<DynamicPage />} />
        <Route path="/contatti" element={<ContactPage />} />
        <Route path="/condizioni-generali" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
      </Route>

      {/* Auth Routes */}
      <Route path="/accesso" element={<AuthPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Admin Routes (main + alias for custom slug) */}
      <Route path="/admin" element={<AdminRouteTree />}>
        <Route index element={<AdminDashboard />} />
        {/* Contacts - accessible to all roles */}
        <Route path="contatti" element={<AdminContacts />} />
        <Route
          path="contatti/impostazioni"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminContactSettings />
            </RoleProtectedRoute>
          }
        />
        {/* Pages - accessible to editor, admin, super_admin */}
        <Route
          path="pagine"
          element={
            <RoleProtectedRoute allowedRoles={["editor", "admin", "super_admin"]}>
              <AdminPages />
            </RoleProtectedRoute>
          }
        />
        {/* Settings - accessible to admin, super_admin */}
        <Route
          path="impostazioni"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminSettings />
            </RoleProtectedRoute>
          }
        />
        {/* Accounts - accessible to admin, super_admin */}
        <Route
          path="account"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminAccounts />
            </RoleProtectedRoute>
          }
        />
        {/* Social - accessible to admin, super_admin */}
        <Route
          path="social"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminSocial />
            </RoleProtectedRoute>
          }
        />
        {/* Profile - accessible to all */}
        <Route path="profilo" element={<AdminProfile />} />
        {/* Templates - accessible to admin, super_admin */}
        <Route
          path="template"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminTemplates />
            </RoleProtectedRoute>
          }
        />
        {/* Header - accessible to admin, super_admin */}
        <Route
          path="header"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminHeader />
            </RoleProtectedRoute>
          }
        />
        {/* Footer - accessible to admin, super_admin */}
        <Route
          path="footer"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminFooter />
            </RoleProtectedRoute>
          }
        />
        {/* Changelog - accessible only to super_admin */}
        <Route
          path="changelog"
          element={
            <RoleProtectedRoute allowedRoles={["super_admin"]}>
              <AdminChangelog />
            </RoleProtectedRoute>
          }
        />
      </Route>

      {/* Alias: /pannello-admin -> same admin app */}
      <Route path="/pannello-admin" element={<AdminRouteTree />}>
        <Route index element={<AdminDashboard />} />
        <Route path="contatti" element={<AdminContacts />} />
        <Route
          path="contatti/impostazioni"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminContactSettings />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="pagine"
          element={
            <RoleProtectedRoute allowedRoles={["editor", "admin", "super_admin"]}>
              <AdminPages />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="impostazioni"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminSettings />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="account"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminAccounts />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="social"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminSocial />
            </RoleProtectedRoute>
          }
        />
        <Route path="profilo" element={<AdminProfile />} />
        <Route
          path="template"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminTemplates />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="header"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminHeader />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="footer"
          element={
            <RoleProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminFooter />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="changelog"
          element={
            <RoleProtectedRoute allowedRoles={["super_admin"]}>
              <AdminChangelog />
            </RoleProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
