
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Star, Wifi, Coffee, Wind, Tv, ShieldCheck, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useLocalStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { BookingModal } from '@/components/booking-modal';

const hotels = [
  {
    id: 'h1',
    name: 'Aman Tokyo',
    location: 'Otemachi, Tokyo',
    price: '$1,250',
    rating: 4.9,
    image: 'tokyo',
    amenities: ['Spa', 'Pool', 'Fine Dining', 'City View'],
    status: 'High Demand'
  },
  {
    id: 'h2',
    name: 'Banyan Tree Vabbinfaru',
    location: 'North Male Atoll, Maldives',
    price: '$950',
    rating: 5.0,
    image: 'maldives',
    amenities: ['Beachfront', 'Villas', 'Snorkeling', 'Romantic'],
    status: 'Exclusive'
  },
  {
    id: 'h3',
    name: 'The Ritz-Carlton Paris',
    location: 'Place Vendôme, Paris',
    price: '$1,800',
    rating: 4.8,
    image: 'paris',
    amenities: ['Historic', 'Luxury', 'Garden', 'Suites'],
    status: 'Few Rooms Left'
  },
  {
    id: 'h4',
    name: 'Burj Al Arab Jumeirah',
    location: 'Umm Suqeim, Dubai',
    price: '$2,100',
    rating: 5.0,
    image: 'dubai',
    amenities: ['7-Star', 'Helipad', 'Underwater Rest.', 'Private Beach'],
    status: 'Popular'
  }
];

export default function HotelsPage() {
  const [bookingItem, setBookingItem] = useState<any>(null);
  const { user } = useLocalStore();
  const { toast } = useToast();

  const handleBook = (hotel: any) => {
    if (!user) {
      toast({ title: "Login Required", description: "Please login to book stays.", variant: "destructive" });
      return;
    }
    const imgUrl = PlaceHolderImages.find(img => img.id === hotel.image)?.imageUrl || '';
    setBookingItem({ ...hotel, image: imgUrl });
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="space-y-4">
          <h1 className="text-5xl font-headline font-bold">Premium <span className="text-primary">Stays</span></h1>
          <p className="text-muted-foreground text-xl max-w-2xl">Hand-picked luxury hotels and exclusive resorts around the globe.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {hotels.map((hotel) => (
          <div key={hotel.id} className="group glass-card rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border-none">
            <div className="relative w-full md:w-72 h-72 md:h-auto overflow-hidden">
              <Image
                src={PlaceHolderImages.find(img => img.id === hotel.image)?.imageUrl || ''}
                alt={hotel.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-primary/90 text-white backdrop-blur-md rounded-lg border-none">
                  {hotel.status}
                </Badge>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-muted-foreground ml-1">({hotel.rating})</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground text-sm font-medium">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    Verified Stay
                  </div>
                </div>

                <h3 className="text-3xl font-headline font-bold">{hotel.name}</h3>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  {hotel.location}
                </p>

                <div className="flex flex-wrap gap-2 py-4">
                  {hotel.amenities.map((amenity) => (
                    <span key={amenity} className="text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full text-foreground/70">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-6">
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Price per night</p>
                  <p className="text-3xl font-bold text-white">{hotel.price}</p>
                </div>
                <Button onClick={() => handleBook(hotel)} className="bg-gradient-primary rounded-xl px-8 h-12 font-bold shadow-lg shadow-primary/20">
                  Book Stay
                </Button>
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
        type="hotel" 
      />
    </div>
  );
}
