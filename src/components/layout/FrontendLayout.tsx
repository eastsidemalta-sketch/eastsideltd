import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { usePageTracking } from '@/hooks/usePageTracking';

export const FrontendLayout: React.FC = () => {
  usePageTracking();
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
