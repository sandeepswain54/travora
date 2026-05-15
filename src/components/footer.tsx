import Link from 'next/link';
import { Compass, Instagram, Twitter, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  return (
    <footer className="bg-card border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <Compass className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-headline font-bold text-white">Travora</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Experience travel like never before. AI-powered itineraries, exclusive deals, and premium stays tailored just for you.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline font-semibold text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/destinations" className="text-muted-foreground hover:text-primary transition-colors">Destinations</Link></li>
              <li><Link href="/hotels" className="text-muted-foreground hover:text-primary transition-colors">Premium Hotels</Link></li>
              <li><Link href="/packages" className="text-muted-foreground hover:text-primary transition-colors">Vacation Packages</Link></li>
              <li><Link href="/ai-planner" className="text-muted-foreground hover:text-primary transition-colors">AI Trip Planner</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">Travel Stories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-headline font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Travel Lane, Adventure City, World 45678</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@travora.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="font-headline font-semibold text-lg">Newsletter</h4>
            <p className="text-muted-foreground">Get exclusive deals and travel inspiration directly in your inbox.</p>
            <div className="flex flex-col gap-2">
              <Input placeholder="Email Address" className="bg-background border-border" />
              <Button className="bg-gradient-primary w-full">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 Travora. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-primary">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}