import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// Layouts
import { FrontendLayout } from "@/components/layout/FrontendLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";

// Frontend Pages
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import ContactPage from "@/pages/ContactPage";
import PagesListPage from "@/pages/PagesListPage";
import DynamicPage from "@/pages/DynamicPage";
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

const AppRoutes = () => {
  return (
    <Routes>
      {/* Frontend Routes */}
      <Route element={<FrontendLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/chi-siamo" element={<AboutPage />} />
        <Route path="/servizi" element={<ServicesPage />} />
        <Route path="/pagine" element={<PagesListPage />} />
        <Route path="/pagina/:slug" element={<DynamicPage />} />
        <Route path="/contatti" element={<ContactPage />} />
      </Route>
      
      {/* Auth Routes */}
      <Route path="/accesso" element={<AuthPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="impostazioni" element={<AdminSettings />} />
        <Route path="account" element={<AdminAccounts />} />
        <Route path="pagine" element={<AdminPages />} />
        <Route path="contatti" element={<AdminContacts />} />
        <Route path="contatti/impostazioni" element={<AdminContactSettings />} />
        <Route path="social" element={<AdminSocial />} />
        <Route path="profilo" element={<AdminProfile />} />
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
