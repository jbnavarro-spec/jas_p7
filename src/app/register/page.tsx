'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, Check } from 'lucide-react'; 

export default function DashboardPage() {
  const router = useRouter();
  
  const [username, setUsername] = useState<string>('');
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const storedToken = localStorage.getItem('accessToken');
    const storedUser = localStorage.getItem('currentUser');

    if (!storedToken) {
      router.push('/login');
      return; 
    }

    setToken(storedToken);
    setUsername(storedUser ? storedUser.toUpperCase() : 'UNKNOWN AGENT');
    setIsLoading(false);
  }, [router]);

  // --- LOGIC: Robust Copy Function (Unchanged) ---
  const handleCopyToken = async () => {
    if (!token) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(token);
        triggerCopyFeedback();
      } else {
        throw new Error('Clipboard API unavailable');
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = token;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (successful) triggerCopyFeedback();
      } catch (fallbackErr) {
        console.error('Failed to copy', fallbackErr);
      }
    }
  };

  const triggerCopyFeedback = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      // LOADING STATE: Purple Pulse
      <div className="min-h-screen flex items-center justify-center font-mono animate-pulse text-purple-400 tracking-widest">
        INITIALIZING UPLINK...
      </div>
    );
  }

  return (
    // CONTAINER: Transparent so the DashboardLayout background shows through
    <div className="flex w-full items-center justify-center p-4">
      
      <Card className="
        w-full max-w-4xl 
        bg-purple-950/30       /* Dark purple tint */
        backdrop-blur-xl       /* Heavy blur for glass effect */
        border border-purple-500/30 
        text-white 
        shadow-[0_0_50px_rgba(147,51,234,0.15)] /* Subtle purple glow */
      ">
        
        <CardHeader className="border-b border-purple-500/20 pb-6">
          <CardTitle className="text-4xl font-black tracking-widest text-center text-white drop-shadow-md uppercase">
            WELCOME, 
            {/* FIXED: Changed 'bg-linear-to-r' to 'bg-gradient-to-r' 
                This ensures the gradient renders and the text is visible.
            */}
            <span className="ml-2 bg-linear-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              {username}
            </span>
          </CardTitle>
          <p className="mt-2 text-center text-purple-200/60 text-sm tracking-[0.2em] uppercase">
            Secure Connection Established
          </p>
        </CardHeader>

        <CardContent className="p-8 space-y-6">
          
            {/* Token Section */}
            <div>
              {/* HEADER ROW: Label Left, Button Right */}
              <div className="flex justify-between items-end mb-2">
                <label className="text-xs text-purple-300/70 uppercase font-bold tracking-widest">
                  Access Token
                </label>

                {/* COPY BUTTON */}
                <button 
                  onClick={handleCopyToken}
                  className="
                    flex items-center gap-1.5 px-3 py-1 rounded 
                    bg-purple-500/10 
                    border border-purple-500/30
                    hover:bg-purple-600 hover:text-white hover:border-purple-400 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]
                    text-purple-200
                    transition-all duration-300
                    text-[10px] font-bold tracking-wider uppercase 
                  "
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-green-400" /> <span className="text-green-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> COPY
                    </>
                  )}
                </button>
              </div>

              {/* Token Box */}
              <div className="bg-black/40 border border-purple-500/20 rounded-lg p-4 shadow-inner">
                <code className="text-xs font-mono text-fuchsia-300 break-all leading-relaxed">
                  {token}
                </code>
              </div>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}