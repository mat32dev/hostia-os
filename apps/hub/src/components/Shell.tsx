'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { AuthScreen } from '@/components/AuthScreen';
import { getToken } from '@/lib/auth';

/**
 * Client-side application shell. If there is no session token we render the
 * welcome / login / register screen instead of the dashboard so first-time
 * visitors never hit an unauthenticated error wall.
 */
export function Shell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [token] = useState(() => getToken());

  if (!token) {
    return <AuthScreen />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="lg:pl-64">
        <Header onMenuClick={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-[1600px] p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}