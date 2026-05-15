import Link from 'next/link';
import Image from 'next/image';
import { Search, Calendar, Users, MapPin, Sparkles, TrendingUp, ShieldCheck, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const featuredDestinations = [
  { id: 'bali', name: 'Bali', country: 'Indonesia', rating: 4.9, price: '$799', image: 'bali' },
  { id: 'switzerland', name: 'Alps', country: 'Switzerland', rating: 4.8, price: '$1,299', image: 'switzerland' },
  { id: 'paris', name: 'Paris', country: 'France', rating: 4.7, price: '$950', image: 'paris' },
  { id: 'dubai', name: 'Dubai', country: 'UAE', rating: 4.9, price: '$1,100', image: 'dubai' },
  { id: 'maldives', name: 'Male', country: 'Maldives', rating: 5.0, price: '$2,400', image: 'maldives' },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', rating: 4.8, price: '$1,350', image: 'tokyo' },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg')?.imageUrl || '';

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Hero Background"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
        </div>

        <div className="relative z-10 max-w-5xl px-6 text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-accent font-medium text-sm">
            <Sparkles className="w-4 h-4" />
            New: AI-Powered Trip Planning
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold tracking-tight text-white">
            Explore The <span className="text-gradient">World</span> <br /> Smarter.
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto font-light leading-relaxed">
            Discover breathtaking destinations, book premium hotels, and plan your entire journey with our advanced AI assistant.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/destinations">
              <Button size="lg" className="bg-gradient-primary px-8 h-14 text-lg font-semibold rounded-2xl w-full sm:w-auto shadow-xl shadow-primary/20">
                Explore Trips
              </Button>
            </Link>
            <Link href="/ai-planner">
              <Button size="lg" variant="outline" className="px-8 h-14 text-lg font-semibold rounded-2xl glass border-white/20 hover:bg-white/10 w-full sm:w-auto">
                Plan with AI
              </Button>
            </Link>
          </div>

          {/* Floating Search Bar */}
          <div className="hidden md:flex max-w-4xl mx-auto glass p-3 rounded-[2rem] border-white/10 shadow-2xl items-center gap-2 mt-12">
            <div className="flex-1 flex items-center gap-3 px-4 border-r border-white/10">
              <MapPin className="text-primary w-5 h-5" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Destination</p>
                <input placeholder="Where to?" className="bg-transparent border-none outline-none text-sm font-medium w-full" />
              </div>
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 border-r border-white/10">
              <Calendar className="text-primary w-5 h-5" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Date</p>
                <input type="text" placeholder="Add dates" className="bg-transparent border-none outline-none text-sm font-medium w-full" />
              </div>
            </div>
            <div className="flex-1 flex items-center gap-3 px-4">
              <Users className="text-primary w-5 h-5" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Guests</p>
                <input placeholder="Add guests" className="bg-transparent border-none outline-none text-sm font-medium w-full" />
              </div>
            </div>
            <Button size="icon" className="h-12 w-12 rounded-[1.5rem] bg-gradient-primary shrink-0">
              <Search className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Popular <span className="text-primary">Destinations</span></h2>
            <p className="text-muted-foreground text-lg max-w-xl">Curated lists of the world's most sought-after travel locations this season.</p>
          </div>
          <Link href="/destinations">
            <Button variant="link" className="text-primary text-lg p-0 font-semibold group">
              View all destinations <TrendingUp className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.map((dest) => (
            <div key={dest.id} className="group cursor-pointer">
              <div className="relative h-[450px] rounded-[2rem] overflow-hidden glass-card">
                <Image
                  src={PlaceHolderImages.find(img => img.id === dest.image)?.imageUrl || ''}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                <div className="absolute top-6 right-6 glass px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
                  <span className="text-yellow-400 text-sm">★</span>
                  <span className="text-sm font-bold text-white">{dest.rating}</span>
                </div>

                <div className="absolute bottom-8 left-8 right-8 text-white space-y-2">
                  <p className="text-sm font-medium text-white/80 uppercase tracking-widest">{dest.country}</p>
                  <h3 className="text-3xl font-headline font-bold">{dest.name}</h3>
                  <div className="flex items-center justify-between pt-4">
                    <p className="text-xl font-bold">Starts at <span className="text-primary">{dest.price}</span></p>
                    <Button variant="secondary" size="sm" className="rounded-xl font-bold">Details</Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-4xl font-headline font-bold">Why Travel with <span className="text-gradient">Travora</span>?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We redefine the travel experience with cutting-edge technology and human touch.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Sparkles, title: "AI Planner", desc: "Get custom itineraries generated by our state-of-the-art AI based on your preferences." },
              { icon: ShieldCheck, title: "Secure Booking", desc: "100% secure payment gateways and instant confirmation for every booking." },
              { icon: TrendingUp, title: "Best Prices", desc: "Our smart price tracking ensures you get the most value for every dollar spent." },
              { icon: Headphones, title: "24/7 Support", desc: "Our global support team is ready to help you anywhere, anytime in your journey." },
            ].map((feature, idx) => (
              <div key={idx} className="space-y-6 group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-colors">
                  <feature.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-headline font-bold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}