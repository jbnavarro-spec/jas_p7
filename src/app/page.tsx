'use client';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  const router = useRouter();

  // --- THEME CONFIGURATION ---
  // Agent Theme (Order/System): Indigo/Violet
  const agentBorder = 'border-violet-600';
  const agentHover = 'hover:bg-violet-600';
  const agentShadow = 'shadow-[0_0_15px_rgba(124,58,237,0.5)] hover:shadow-[0_0_30px_rgba(124,58,237,0.8)]';

  // User Theme (Chaos/Resistance): Neon Fuchsia/Purple
  const userBorder = 'border-fuchsia-500';
  const userHover = 'hover:bg-fuchsia-500';
  const userShadow = 'shadow-[0_0_15px_rgba(217,70,239,0.5)] hover:shadow-[0_0_30px_rgba(217,70,239,0.8)]';

  return (
    // MAIN CONTAINER: Dark Cyberpunk Background
    <div 
      className="relative flex items-center justify-center h-screen bg-cover bg-center overflow-hidden bg-black"
      // Suggestion: Swap this image for a cityscape or abstract neon grid
      style={{ backgroundImage: "url('/cyberpunk-city.jpg')" }} 
    >
      {/* OVERLAY: Heavy dark tint to make neon pop */}
      <div className="absolute inset-0 bg-[#0f0720]/80" />

      {/* CONTENT CARD: Glassmorphism with Purple Borders */}
      <Card className="relative z-10 w-full max-w-lg p-8 shadow-2xl bg-black/40 backdrop-blur-md border-y-2 border-purple-500/50 border-x-0">
        <CardContent className="p-0 text-center space-y-8">
          
          {/* WELCOME TEXT */}
          <div className="space-y-2">
            <h1 className="text-6xl font-black text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-fuchsia-400 tracking-tighter drop-shadow-[0_2px_10px_rgba(168,85,247,0.5)]">
              SECTOR V
            </h1>
            <p className="text-lg text-purple-200 font-medium tracking-[0.2em] uppercase drop-shadow-md">
              Choose Your Allegiance
            </p>
          </div>

          {/* CHOICE BUTTONS */}
          <div className="grid grid-cols-1 gap-6 pt-4">
            
            {/* OPTION 1: THE AGENT */}
            <Button 
              onClick={() => router.push('/login?role=agent')}
              className={`h-14 text-xl bg-black/60 text-violet-100 font-bold uppercase tracking-widest transition-all duration-300 border-2 ${agentBorder} ${agentHover} hover:text-white hover:scale-[1.02] ${agentShadow}`}
            >
              Initialize Agent
            </Button>

          

          </div>

        </CardContent>
      </Card>
      
      {/* --- BACKGROUND ATMOSPHERE --- */}
      
      {/* Agent Glow (Top Left) - Deep Indigo */}
      <div className="absolute z-0 top-0 left-0 w-[500px] h-[500px] bg-violet-900 rounded-full blur-[150px] opacity-30 animate-pulse" />

      {/* User Glow (Bottom Right) - Hot Fuchsia */}
      <div className="absolute z-0 bottom-0 right-0 w-[500px] h-[500px] bg-fuchsia-900 rounded-full blur-[150px] opacity-30 animate-pulse delay-700" />

      {/* Scanline Effect (Optional subtle grid) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[1] pointer-events-none bg-[length:100%_2px,3px_100%] opacity-20" />

    </div>
  );
}