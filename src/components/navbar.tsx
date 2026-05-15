
"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Compass, Menu, X, User, Sparkles, Map, Building2, Package, Search, LogOut, Heart, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLocalStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const navLinks = [
  { name: 'Destinations', href: '/destinations', icon: Map },
  { name: 'Hotels', href: '/hotels', icon: Building2 },
  { name: 'Packages', href: '/packages', icon: Package },
  { name: 'AI Planner', href: '/ai-planner', icon: Sparkles },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, isLoaded } = useLocalStore();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out of your session.",
    });
    router.push('/');
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'glass py-3 shadow-2xl backdrop-blur-xl' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <Compass className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-headline font-bold tracking-tight text-white">
            Travora
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <link.icon className="w-4 h-4" />
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-foreground/80">
            <Search className="w-5 h-5" />
          </Button>
          
          {isLoaded ? (
            user ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard">
                  <Button variant="outline" className="border-primary/20 hover:border-primary/50 gap-2 rounded-xl">
                    <User className="w-4 h-4" />
                    {user.name.split(' ')[0]}
                  </Button>
                </Link>
                
                <div className="h-6 w-px bg-white/10 mx-1" />

                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-red-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl"
                  onClick={handleLogout}
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button variant="outline" className="border-primary/20 hover:border-primary/50 gap-2 rounded-xl">
                  <User className="w-4 h-4" />
                  Login
                </Button>
              </Link>
            )
          ) : (
            <div className="w-24 h-10 bg-white/5 animate-pulse rounded-xl" />
          )}

          <Link href="/ai-planner">
            <Button className="bg-gradient-primary shadow-lg shadow-primary/25 border-none rounded-xl">
              Start Planning
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-background/95 backdrop-blur-xl z-40 p-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium flex items-center gap-3 p-3 rounded-xl bg-white/5"
              >
                <link.icon className="w-5 h-5 text-primary" />
                {link.name}
              </Link>
            ))}
            
            {user && (
              <>
                <div className="h-px bg-white/10 my-2" />
                <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium flex items-center gap-3 p-3 rounded-xl bg-white/5">
                  <Calendar className="w-5 h-5 text-accent" />
                  My Bookings
                </Link>
                <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium flex items-center gap-3 p-3 rounded-xl bg-white/5">
                  <Heart className="w-5 h-5 text-red-400" />
                  Wishlist
                </Link>
              </>
            )}

            <div className="h-px bg-white/10 my-2" />
            
            {isLoaded ? (
              user ? (
                <>
                  <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full py-6 text-lg rounded-xl">
                      Profile ({user.name})
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    className="w-full py-6 text-lg rounded-xl text-red-400 bg-red-500/5"
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full py-6 text-lg rounded-xl">
                    Login
                  </Button>
                </Link>
              )
            ) : null}
            
            <Link href="/ai-planner" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full bg-gradient-primary py-6 text-lg rounded-xl">
                AI Trip Planner
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
