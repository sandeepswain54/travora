
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Compass, Mail, Lock, ArrowRight, User, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLocalStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useLocalStore();
  const router = useRouter();
  const { toast } = useToast();

  const handleAction = (type: 'login' | 'register') => {
    if (!email || (type === 'register' && !name)) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please fill in all required fields.' });
      return;
    }
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const userData = {
        name: name || email.split('@')[0] || 'Traveler',
        email: email,
        avatar: `https://picsum.photos/seed/${email}/100/100`,
        verified: true
      };
      login(userData);
      toast({
        title: type === 'login' ? "Welcome Back!" : "Account Created Successfully",
        description: "Redirecting to your dashboard...",
      });
      router.push('/dashboard');
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 pt-20">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        <div className="text-center space-y-2">
          <div className="inline-flex w-16 h-16 bg-gradient-primary rounded-3xl items-center justify-center shadow-xl shadow-primary/20 mb-4">
            <Compass className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-headline font-bold">Welcome to <span className="text-primary">Travora</span></h1>
          <p className="text-muted-foreground">The world is waiting for you</p>
        </div>

        <div className="glass-card p-8 rounded-[2.5rem] overflow-hidden relative">
          {loading && (
            <div className="absolute inset-0 z-50 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-4 animate-in fade-in">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="font-bold text-lg">Syncing your journey...</p>
            </div>
          )}

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-background/50 p-1 rounded-2xl h-12">
              <TabsTrigger value="login" className="rounded-xl">Login</TabsTrigger>
              <TabsTrigger value="register" className="rounded-xl">Register</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      type="email" 
                      placeholder="alex@travel.com" 
                      className="pl-12 h-12 rounded-xl bg-background/50 border-white/5"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-12 h-12 rounded-xl bg-background/50 border-white/5"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <Button onClick={() => handleAction('login')} className="w-full h-12 bg-gradient-primary rounded-xl font-bold group">
                Continue <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </TabsContent>

            <TabsContent value="register" className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="John Doe" 
                      className="pl-12 h-12 rounded-xl bg-background/50 border-white/5"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      type="email" 
                      placeholder="john@travel.com" 
                      className="pl-12 h-12 rounded-xl bg-background/50 border-white/5"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <Button onClick={() => handleAction('register')} className="w-full h-12 bg-gradient-primary rounded-xl font-bold group">
                Create Account <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </TabsContent>
          </Tabs>

          <div className="mt-8 text-center text-xs text-muted-foreground">
            By continuing, you agree to Travora's Terms and Conditions.
          </div>
        </div>
      </div>
    </div>
  );
}
