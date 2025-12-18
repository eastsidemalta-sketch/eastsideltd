import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { usePageTracking } from '@/hooks/usePageTracking';
import { MaintenancePage } from '@/components/MaintenancePage';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export const FrontendLayout: React.FC = () => {
  usePageTracking();
  const { user, isSuperAdmin, isAdmin } = useAuth();
  const location = useLocation();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [loading, setLoading] = useState(true);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const checkMaintenance = async () => {
      const { data } = await supabase
        .from('site_settings')
        .select('maintenance_mode')
        .single();
      
      setMaintenanceMode(data?.maintenance_mode || false);
      setLoading(false);
    };
    checkMaintenance();
  }, []);

  // Show maintenance page only if maintenance mode is on AND user is not admin/super_admin
  if (!loading && maintenanceMode && !(isSuperAdmin || isAdmin)) {
    return <MaintenancePage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
};
