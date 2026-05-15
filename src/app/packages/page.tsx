
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Search, MapPin, Star, Calendar, Users, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useLocalStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { BookingModal } from '@/components/booking-modal';

const packages = [
  {
    id: 'p1',
    name: 'Eternal Japan Explorer',
    duration: '10 Days, 9 Nights',
    price: '$2,499',
    rating: 4.9,
    image: 'tokyo',
    location: 'Japan',
    highlights: ['Bullet Train Pass', 'Luxury Hotels', 'Private Guide', 'Temple Tours'],
    badge: 'Best Seller'
  },
  {
    id: 'p2',
    name: 'Swiss Alps Grand Tour',
    duration: '7 Days, 6 Nights',
    price: '$1,850',
    rating: 4.8,
    image: 'switzerland',
    location: 'Switzerland',
    highlights: ['Glacier Express', 'Skiing Lessons', 'Spa Access', 'Wine Tasting'],
    badge: 'Seasonal'
  },
  {
    id: 'p3',
    name: 'Bali Spiritual Retreat',
    duration: '5 Days, 4 Nights',
    price: '$899',
    rating: 5.0,
    image: 'bali',
    location: 'Indonesia',
    highlights: ['Yoga Sessions', 'Villa Stay', 'Waterfall Trek', 'Local Cuisine'],
    badge: 'Recommended'
  }
];

export default function PackagesPage() {
  const [bookingItem, setBookingItem] = useState<any>(null);
  const { user } = useLocalStore();
  const { toast } = useToast();

  const handleBook = (pkg: any) => {
    if (!user) {
      toast({ title: "Login Required", description: "Please login to book packages.", variant: "destructive" });
      return;
    }
    const imgUrl = PlaceHolderImages.find(img => img.id === pkg.image)?.imageUrl || '';
    setBookingItem({ ...pkg, image: imgUrl });
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="space-y-4 mb-16">
        <h1 className="text-5xl font-headline font-bold">Curated <span className="text-primary">Packages</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl">All-inclusive travel experiences designed for maximum adventure.</p>
      </div>

      <div className="space-y-12">
        {packages.map((pkg) => (
          <div key={pkg.id} className="group glass-card rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl border-none">
            <div className="relative w-full lg:w-[450px] h-80 lg:h-auto overflow-hidden">
              <Image
                src={PlaceHolderImages.find(img => img.id === pkg.image)?.imageUrl || ''}
                alt={pkg.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-6 left-6">
                <Badge className="bg-primary/90 text-white backdrop-blur-md rounded-xl py-1.5 px-4 border-none font-bold">
                  {pkg.badge}
                </Badge>
              </div>
            </div>

            <div className="p-8 lg:p-12 flex-1 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-3xl lg:text-4xl font-headline font-bold">{pkg.name}</h3>
                    <div className="flex items-center gap-4 text-muted-foreground font-medium">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {pkg.duration}</span>
                      <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> Group of 2-10</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xl font-bold">
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    {pkg.rating}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {pkg.highlights.map((h) => (
                    <div key={h} className="glass p-3 rounded-2xl flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                      <Zap className="w-3 h-3 text-primary" /> {h}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
                <div className="text-center sm:text-left">
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">All Inclusive From</p>
                  <p className="text-4xl font-bold text-white">{pkg.price} <span className="text-sm font-normal text-muted-foreground">/ person</span></p>
                </div>
                <div className="flex gap-4 w-full sm:w-auto">
                  <Button onClick={() => handleBook(pkg)} className="flex-1 sm:flex-none bg-gradient-primary h-14 rounded-2xl px-12 font-bold shadow-xl shadow-primary/20 group">
                    Book Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={!!bookingItem} 
        onClose={() => setBookingItem(null)} 
        item={bookingItem} 
        type="package" 
      />
    </div>
  );
}
