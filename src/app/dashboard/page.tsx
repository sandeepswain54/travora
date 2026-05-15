
"use client";

import { Calendar, Heart, History, Settings, User, MapPin, Compass, Bell, LogOut, Users, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { useLocalStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {
  const { user, logout, isLoaded, bookings, wishlist, savedPlans } = useLocalStore();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !user) {
      router.push('/login');
    }
  }, [user, isLoaded, router]);

  if (!isLoaded || !user) return null;

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Nav */}
        <div className="md:w-64 space-y-4">
          <div className="glass-card p-6 rounded-3xl flex flex-col items-center text-center space-y-4 mb-8">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20">
              <Image src={user.avatar} alt="User" fill className="object-cover" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{user.name}</h3>
              <p className="text-sm text-muted-foreground">Elite Explorer</p>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { icon: User, label: 'Profile', active: true },
              { icon: Calendar, label: 'My Bookings', active: false },
              { icon: Heart, label: 'Wishlist', active: false },
              { icon: History, label: 'Saved Plans', active: false },
              { icon: Bell, label: 'Notifications', active: false },
              { icon: Settings, label: 'Settings', active: false },
            ].map((item) => (
              <Button
                key={item.label}
                variant={item.active ? 'default' : 'ghost'}
                className="w-full justify-start gap-3 h-12 rounded-xl text-lg"
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Button>
            ))}
            <Button 
              variant="ghost" 
              className="w-full justify-start gap-3 h-12 rounded-xl text-lg text-red-400 hover:text-red-500 hover:bg-red-500/10"
              onClick={() => {
                logout();
                router.push('/');
              }}
            >
              <LogOut className="w-5 h-5" />
              Logout
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-12">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-headline font-bold">Welcome Back, <span className="text-primary">{user.name.split(' ')[0]}</span></h1>
            <Button className="bg-gradient-primary rounded-xl px-6 h-12" onClick={() => router.push('/destinations')}>New Adventure</Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="glass-card border-none rounded-3xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase font-black">AI Plans</p>
                  <p className="text-3xl font-bold">{savedPlans.length}</p>
                </div>
              </div>
            </Card>
            <Card className="glass-card border-none rounded-3xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase font-black">Bookings</p>
                  <p className="text-3xl font-bold">{bookings.length}</p>
                </div>
              </div>
            </Card>
            <Card className="glass-card border-none rounded-3xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase font-black">Wishlist</p>
                  <p className="text-3xl font-bold">{wishlist.length}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking History */}
          <div className="space-y-6">
            <h2 className="text-2xl font-headline font-bold">Recent Bookings</h2>
            {bookings.length > 0 ? (
              <div className="space-y-6">
                {bookings.map((booking) => (
                  <Card key={booking.id} className="glass-card border-none rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <div className="flex flex-col md:flex-row">
                      <div className="relative w-full md:w-64 h-48 md:h-auto bg-muted">
                        <Image src={booking.image} alt={booking.name} fill className="object-cover" />
                      </div>
                      <div className="p-8 flex-1 space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px]">
                              <MapPin className="w-3 h-3" /> {booking.location}
                            </div>
                            <h3 className="text-2xl font-headline font-bold">{booking.name}</h3>
                            <p className="text-xs text-muted-foreground font-mono">ID: {booking.id}</p>
                          </div>
                          <div className="glass px-4 py-2 rounded-2xl text-center border-primary/20 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-sm font-bold text-green-400">Confirmed</span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                          <div className="space-y-1">
                            <p className="text-muted-foreground font-medium uppercase text-[10px]">Travel Date</p>
                            <p className="font-bold">{booking.date}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-muted-foreground font-medium uppercase text-[10px]">Guests</p>
                            <p className="font-bold flex items-center gap-1"><Users className="w-3 h-3" /> {booking.guests}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-muted-foreground font-medium uppercase text-[10px]">Payment</p>
                            <p className="font-bold">{booking.paymentMethod}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-muted-foreground font-medium uppercase text-[10px]">Total Paid</p>
                            <p className="font-bold text-primary text-lg">{booking.totalPrice || booking.price}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center p-12 glass rounded-3xl border-dashed border-2">
                <p className="text-muted-foreground">No bookings found. Time to plan your first trip!</p>
              </div>
            )}
          </div>

          {/* Saved AI Plans */}
          <div className="space-y-6">
            <h2 className="text-2xl font-headline font-bold">Saved AI Itineraries</h2>
            {savedPlans.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedPlans.map((plan) => (
                  <Card key={plan.id} className="glass-card p-6 rounded-3xl space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xl font-bold">{plan.tripName}</h4>
                        <p className="text-sm text-muted-foreground">{plan.destination}</p>
                      </div>
                      <Compass className="text-primary w-6 h-6" />
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Created: {new Date(plan.createdAt).toLocaleDateString()}</span>
                      <span className="font-bold text-primary">{plan.estimatedTotalCost}</span>
                    </div>
                    <Button variant="outline" className="w-full rounded-xl" onClick={() => router.push('/ai-planner')}>
                      Open Full Itinerary
                    </Button>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center p-12 glass rounded-3xl border-dashed border-2">
                <p className="text-muted-foreground">Use the AI Planner to create and save itineraries.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
