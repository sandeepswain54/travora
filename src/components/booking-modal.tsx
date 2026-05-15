
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, CreditCard, Wallet, Smartphone, ShieldCheck, Plane, MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocalStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

interface BookingModalProps {
  item: any;
  isOpen: boolean;
  onClose: () => void;
  type: 'hotel' | 'destination' | 'package';
}

export function BookingModal({ item, isOpen, onClose, type }: BookingModalProps) {
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [guests, setGuests] = useState(1);
  const [date, setDate] = useState('2024-06-15');
  
  const { addBooking } = useLocalStore();

  const priceNum = item ? parseInt(item.price.replace(/[^0-9]/g, '')) : 0;
  const totalPrice = priceNum * guests;
  const formattedTotalPrice = `$${totalPrice.toLocaleString()}`;

  const confirmBooking = () => {
    setStep('processing');
    setTimeout(() => {
      addBooking({
        type: type,
        name: item.name,
        date: date,
        price: item.price,
        image: item.image?.includes('http') ? item.image : `https://picsum.photos/seed/${item.id}/400/300`,
        location: item.location || item.country || 'Global',
        paymentMethod: paymentMethod.toUpperCase(),
        guests: guests,
        totalPrice: formattedTotalPrice
      });
      setStep('success');
    }, 2500);
  };

  if (!item) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] overflow-hidden glass border-none p-0 shadow-3xl">
        <div className="bg-gradient-primary p-8 text-white relative">
          <DialogTitle className="text-2xl font-headline font-bold flex items-center gap-2">
            {step === 'success' ? <CheckCircle2 className="w-8 h-8" /> : <Plane className="w-6 h-6 rotate-45" />}
            {step === 'success' ? 'Confirmed!' : 'Book Your Trip'}
          </DialogTitle>
          <DialogDescription className="text-white/70 text-sm mt-2">
            {step === 'details' && `Finalizing itinerary for ${item.name}`}
            {step === 'payment' && 'Select your preferred payment method'}
            {step === 'processing' && 'Communicating with secure bank servers...'}
            {step === 'success' && 'Your adventure begins soon!'}
          </DialogDescription>
          <div className="absolute -bottom-6 right-8 w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary shadow-lg">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="p-8">
          {step === 'details' && (
            <div className="space-y-6">
              <div className="p-4 bg-background/50 rounded-2xl flex gap-4 border border-white/5">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-muted">
                  <Image 
                    src={item.image?.includes('http') ? item.image : `https://picsum.photos/seed/${item.id}/400/300`} 
                    alt="Dest" fill className="object-cover" 
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">{item.name}</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location || item.country}</p>
                  <p className="text-primary font-bold mt-1 text-xl">{item.price} <span className="text-xs text-muted-foreground font-normal">/ person</span></p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Check-in Date</label>
                  <Input type="date" className="bg-background/50 rounded-xl h-11" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Guests</label>
                  <Input type="number" className="bg-background/50 rounded-xl h-11" value={guests} onChange={(e) => setGuests(parseInt(e.target.value) || 1)} min="1" max="10" />
                </div>
              </div>
              <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 flex justify-between items-center">
                <span className="text-sm font-medium">Estimated Total:</span>
                <span className="text-2xl font-black text-primary">{formattedTotalPrice}</span>
              </div>
              <Button onClick={() => setStep('payment')} className="w-full h-14 bg-primary rounded-2xl font-bold text-lg mt-4">
                Continue to Payment
              </Button>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              <Tabs defaultValue="card" onValueChange={setPaymentMethod}>
                <TabsList className="grid grid-cols-3 h-14 p-1 rounded-2xl bg-background/50">
                  <TabsTrigger value="card" className="rounded-xl gap-2"><CreditCard className="w-4 h-4" /> Card</TabsTrigger>
                  <TabsTrigger value="upi" className="rounded-xl gap-2"><Smartphone className="w-4 h-4" /> UPI</TabsTrigger>
                  <TabsTrigger value="wallet" className="rounded-xl gap-2"><Wallet className="w-4 h-4" /> Wallet</TabsTrigger>
                </TabsList>
                
                <TabsContent value="card" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Card Number</label>
                    <Input placeholder="XXXX XXXX XXXX 4242" className="bg-background/50 rounded-xl" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Expiry</label>
                      <Input placeholder="MM/YY" className="bg-background/50 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">CVV</label>
                      <Input placeholder="123" type="password" className="bg-background/50 rounded-xl" />
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="upi" className="mt-6">
                  <div className="space-y-4 text-center">
                    <div className="w-32 h-32 bg-white p-2 rounded-2xl mx-auto flex items-center justify-center border-4 border-primary/20">
                      <div className="text-[8px] text-black text-center font-bold">SCAN QR FOR<br/>TRAVORA PAY</div>
                    </div>
                    <Input placeholder="user@upi" className="bg-background/50 rounded-xl text-center text-lg h-12" />
                  </div>
                </TabsContent>

                <TabsContent value="wallet" className="mt-6">
                  <div className="grid grid-cols-2 gap-3">
                    {['Apple Pay', 'Google Pay', 'PayPal', 'PayTM'].map(w => (
                      <Button key={w} variant="outline" className="h-16 rounded-2xl border-white/10 hover:bg-primary/10 hover:border-primary/50">{w}</Button>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
              
              <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Total to pay:</span>
                  <span className="font-bold text-white">{formattedTotalPrice}</span>
                </div>
                <p className="text-[10px] text-muted-foreground text-center">By clicking, you agree to our Terms of Service</p>
              </div>
              
              <Button onClick={confirmBooking} className="w-full h-14 bg-primary rounded-2xl font-bold text-lg">
                Pay & Confirm Booking
              </Button>
            </div>
          )}

          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center space-y-6 py-12">
              <div className="relative">
                <div className="w-24 h-24 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-primary animate-pulse" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold animate-pulse">Processing Payment...</h3>
                <p className="text-sm text-muted-foreground">Verifying with your bank secure gateway.</p>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="flex flex-col items-center justify-center space-y-6 py-8 animate-fade-in text-center">
              <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-2 border-2 border-green-500/20">
                <CheckCircle2 className="w-14 h-14" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold">Pack your bags!</h3>
                <p className="text-muted-foreground text-lg px-8">
                  Your trip to <strong>{item.name}</strong> has been successfully booked. 
                  Check your dashboard for details.
                </p>
              </div>
              <Button onClick={onClose} className="w-full bg-primary h-14 rounded-2xl font-bold">
                View in Dashboard
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
