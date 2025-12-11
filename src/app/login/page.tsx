'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Lock, ArrowRight, Loader2, Zap, ShieldCheck, CheckCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  
  const [isLoginMode, setIsLoginMode] = useState(true);
  
  // Form States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); 
  
  // UI States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Auto-redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) router.push('/dashboard');
  }, [router]);

  // --- NEW: Helper to generate a realistic looking JWT ---
  const generateFakeToken = (user: string) => {
    // Part 1: Header (Standard JWT header)
    const header = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9";
    
    // Part 2: Payload (We encode the actual username and time)
    // btoa() creates a Base64 string from data
    const payloadData = JSON.stringify({ 
      sub: user, 
      iat: Date.now(),
      role: 'agent',
      system_id: 'SYS-892' 
    });
    const payload = btoa(payloadData).replace(/=/g, ''); // Remove padding for URL safety look

    // Part 3: Signature (Random junk to look secure)
    const signature = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

    return `${header}.${payload}.${signature}`;
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccessMessage('');

    // --- 1. BASIC VALIDATION ---
    if (!username || !password) {
      setError('Please fill in all credentials.');
      setIsLoading(false);
      return;
    }

    if (!isLoginMode && password !== confirmPassword) {
      setError('Passwords do not match.');
      setIsLoading(false);
      return;
    }

    // --- 2. SIMULATE NETWORK DELAY ---
    setTimeout(() => {
      // Get our "Fake Database"
      const usersRaw = localStorage.getItem('system_users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];

      if (isLoginMode) {
        // --- LOGIN LOGIC ---
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const validUser = users.find((u: any) => u.username === username && u.password === password);

        if (validUser) {
          // Success: Generate UNIQUE Token
          const token = generateFakeToken(username);

          localStorage.setItem('accessToken', token);
          localStorage.setItem('currentUser', username);
          router.push('/dashboard');
        } else {
          // Fail
          setError('Invalid Username or Password.');
          setIsLoading(false);
        }

      } else {
        // --- REGISTER LOGIC ---
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const userExists = users.find((u: any) => u.username === username);

        if (userExists) {
          setError('Username already taken.');
          setIsLoading(false);
        } else {
          // Success: Save User
          const newUser = { username, password };
          localStorage.setItem('system_users', JSON.stringify([...users, newUser]));
          
          // Switch to Login View + Show Success
          setIsLoginMode(true);
          setSuccessMessage(`Agent "${username}" registered. Please login.`);
          
          // Clear sensitive fields
          setPassword('');
          setConfirmPassword('');
          setIsLoading(false);
        }
      }
    }, 1500); 
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setError('');
    setSuccessMessage('');
    setConfirmPassword('');
    setUsername('');
    setPassword('');
  };

  return (
    <div 
      className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/jasx1.avif')" }}
    >
      <div className="absolute inset-0 bg-[#0f0518]/80 backdrop-blur-[3px] z-0" />

      <div className="relative z-10 w-full max-w-md p-6">
        
        <div className="bg-purple-950/20 backdrop-blur-xl border border-purple-500/30 rounded-2xl shadow-[0_0_50px_rgba(126,34,206,0.2)] p-8">
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-600 mb-4 shadow-lg shadow-purple-500/40">
              <Zap className="text-white w-6 h-6 fill-white" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-widest uppercase drop-shadow-md">
              System <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
                {isLoginMode ? 'Login' : 'Register'}
              </span>
            </h1>
            <p className="text-purple-300/60 text-xs uppercase tracking-[0.2em] mt-2">
              {isLoginMode ? 'Enter Credentials' : 'Create New Agent ID'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            
            {successMessage && (
              <div className="flex items-center gap-2 text-green-400 text-xs font-bold bg-green-950/30 py-3 px-4 rounded border border-green-500/20 animate-in fade-in slide-in-from-top-2">
                <CheckCircle className="w-4 h-4" />
                {successMessage}
              </div>
            )}

            {error && (
              <div className="text-red-400 text-xs text-center font-bold bg-red-950/30 py-2 rounded border border-red-500/20 animate-in fade-in slide-in-from-top-2">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-300 uppercase tracking-wider ml-1">Username</label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400/50 group-focus-within:text-purple-300 transition-colors w-5 h-5" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-black/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder:text-purple-500/30 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/50 transition-all duration-300"
                  placeholder="Agent Name"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-300 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400/50 group-focus-within:text-purple-300 transition-colors w-5 h-5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-black/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder:text-purple-500/30 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/50 transition-all duration-300"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {!isLoginMode && (
               <div className="space-y-1 animate-in fade-in slide-in-from-top-2 duration-300">
               <label className="text-xs font-bold text-purple-300 uppercase tracking-wider ml-1">Confirm Password</label>
               <div className="relative group">
                 <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400/50 group-focus-within:text-purple-300 transition-colors w-5 h-5" />
                 <input
                   type="password"
                   value={confirmPassword}
                   onChange={(e) => setConfirmPassword(e.target.value)}
                   className="w-full pl-10 pr-4 py-3 bg-black/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder:text-purple-500/30 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/50 transition-all duration-300"
                   placeholder="••••••••"
                 />
               </div>
             </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 mt-4 bg-gradient-to-r from-purple-700 to-fuchsia-700 hover:from-purple-600 hover:to-fuchsia-600 text-white font-bold tracking-widest uppercase rounded-lg shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" /> 
                  Processing...
                </>
              ) : (
                <>
                  {isLoginMode ? 'Initialize' : 'Create Account'} <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
          
          <div className="mt-6 text-center space-y-2">
            <button 
              onClick={toggleMode}
              className="text-xs text-purple-300 uppercase tracking-wider hover:text-white transition-colors border-b border-transparent hover:border-purple-400"
            >
              {isLoginMode ? "Don't have an ID? Register" : "Already have an ID? Login"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}