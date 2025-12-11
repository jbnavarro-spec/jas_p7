'use client';

import { useRouter } from 'next/navigation';
import { LogOut, Zap } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const handleLogout = () => {
    // 1. Clear credentials
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentUser');
    
    // 2. Redirect to login
    router.push('/login');
  };

  return (
    // MASTER CONTAINER: Holds the background and scrollable content
    <div className="relative min-h-screen w-full bg-black font-sans text-purple-100 selection:bg-purple-500/30">
      
      {/* 1. FIXED BACKGROUND (Matches Login Page) */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center opacity-40 pointer-events-none"
        style={{ backgroundImage: "url('/jasx1.avif')" }}
      />
      {/* Background Gradient Overlay for readability */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black/80 via-purple-950/20 to-black/90 pointer-events-none" />

      {/* 2. TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-50 w-full border-b border-purple-500/20 bg-[#0f0518]/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-6 max-w-7xl mx-auto">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-500/30">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="text-lg font-black tracking-widest text-white uppercase hidden sm:block">
              System <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">Dashboard</span>
            </span>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-200 bg-red-950/30 border border-red-500/20 rounded-md hover:bg-red-900/50 hover:border-red-500/50 transition-all duration-300 group"
          >
            <LogOut className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Disconnect</span>
          </button>

        </div>
      </header>

      {/* 3. MAIN CONTENT AREA */}
      <main className="relative z-10 flex flex-col items-center justify-start p-6 min-h-[calc(100vh-64px)]">
        <div className="w-full max-w-7xl">
          {children}
        </div>
      </main>

    </div>
  );
}