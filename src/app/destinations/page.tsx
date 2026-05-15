
"use client";

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Search, MapPin, Star, ThermometerSun, Heart, Zap, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useLocalStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { BookingModal } from '@/components/booking-modal';

const allDestinations = [
  { id: 'bali', name: 'Bali', country: 'Indonesia', rating: 4.9, price: '$799', weather: '29°C', image: 'bali', category: 'Beach' },
  { id: 'switzerland', name: 'Interlaken', country: 'Switzerland', rating: 4.8, price: '$1,299', weather: '12°C', image: 'switzerland', category: 'Mountains' },
  { id: 'paris', name: 'Paris', country: 'France', rating: 4.7, price: '$950', weather: '18°C', image: 'paris', category: 'City' },
  { id: 'dubai', name: 'Dubai', country: 'UAE', rating: 4.9, price: '$1,100', weather: '34°C', image: 'dubai', category: 'Luxury' },
  { id: 'maldives', name: 'Male', country: 'Maldives', rating: 5.0, price: '$2,400', weather: '30°C', image: 'maldives', category: 'Beach' },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', rating: 4.8, price: '$1,350', weather: '22°C', image: 'tokyo', category: 'City' },
  { id: 'newyork', name: 'New York', country: 'USA', rating: 4.6, price: '$1,050', weather: '15°C', image: 'newyork', category: 'City' },
];

export default function DestinationsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [bookingItem, setBookingItem] = useState<any>(null);
  
  const categories = ['All', 'Beach', 'Mountains', 'City', 'Luxury', 'Adventure'];
  const { toggleWishlist, wishlist, user } = useLocalStore();
  const { toast } = useToast();

  const filtered = useMemo(() => {
    return allDestinations.filter(d => {
      const matchesCategory = activeCategory === 'All' || d.category === activeCategory;
      const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.country.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const handleSearch = (val: string) => {
    setSearch(val);
    if (val.length > 2) {
      setIsSearching(true);
      setTimeout(() => setIsSearching(false), 800);
    }
  };

  const handleBook = (dest: any) => {
    if (!user) {
      toast({ title: "Login Required", description: "Please login to book trips.", variant: "destructive" });
      return;
    }
    const imgUrl = PlaceHolderImages.find(img => img.id === dest.image)?.imageUrl || '';
    setBookingItem({ ...dest, image: imgUrl, location: dest.country });
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="space-y-4 mb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-headline font-bold">Discover Your Next <span className="text-primary">Adventure</span></h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">AI-optimized routes and exclusive deals for the modern traveler.</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="glass p-6 rounded-[2.5rem] mb-12 flex flex-col lg:flex-row gap-6 items-center shadow-2xl relative overflow-hidden">
        {isSearching && <div className="absolute bottom-0 left-0 h-1 bg-primary animate-progress-indeterminate w-full" />}
        <div className="flex-1 relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input 
            placeholder="Search country, city, or resort..." 
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-12 bg-background/50 border-none h-14 rounded-2xl text-lg focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'ghost'}
              onClick={() => setActiveCategory(cat)}
              className="rounded-xl h-12 px-6 font-semibold"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Destination Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((dest) => (
            <div key={dest.id} className="group relative glass-card rounded-[2.5rem] overflow-hidden flex flex-col h-full hover:-translate-y-2 duration-500">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={PlaceHolderImages.find(img => img.id === dest.image)?.imageUrl || ''}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <button 
                  onClick={() => toggleWishlist(dest.id)}
                  className={`absolute top-4 right-4 glass p-2 rounded-full backdrop-blur-md transition-all active:scale-75 ${wishlist.includes(dest.id) ? 'text-red-500 scale-110' : 'text-white/80'}`}
                >
                  <Heart className={`w-5 h-5 ${wishlist.includes(dest.id) ? 'fill-current' : ''}`} />
                </button>
                <div className="absolute bottom-4 left-4 glass px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
                  <ThermometerSun className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-bold text-white">{dest.weather}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">{dest.country}</span>
                  <div className="flex items-center gap-1 text-sm font-bold">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {dest.rating}
                  </div>
                </div>
                <h3 className="text-2xl font-headline font-bold mb-4">{dest.name}</h3>
                
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">Starts at</p>
                    <p className="text-xl font-bold text-white">{dest.price}</p>
                  </div>
                  <Button 
                    onClick={() => handleBook(dest)}
                    size="sm" 
                    className="bg-gradient-primary rounded-xl px-4 font-bold"
                  >
                    Book Trip
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 glass rounded-[3rem] border-dashed border-2">
          <Zap className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-20" />
          <h2 className="text-2xl font-bold">No destinations found</h2>
          <p className="text-muted-foreground">Try searching for something else like "Japan" or "Bali".</p>
        </div>
      )}

      {/* Booking Modal */}
      <BookingModal 
        isOpen={!!bookingItem} 
        onClose={() => setBookingItem(null)} 
        item={bookingItem} 
        type="destination" 
      />
    </div>
  );
}
