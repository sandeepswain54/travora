
"use client";

import { useState, useEffect } from 'react';
import { Sparkles, MapPin, Calendar, Wallet, Footprints, Loader2, Plane, Utensils, Hotel, ArrowRight, Save, CheckCircle, Search, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useLocalStore } from '@/lib/store';

// Demo Smart Templates
const TEMPLATES: Record<string, any> = {
  adventure: {
    tripName: "High Octane Expedition",
    estimatedTotalCost: "$1,850",
    hotelRecommendation: {
      name: "Wilderness Summit Lodge",
      description: "A mountain-side retreat focused on outdoor activities and guided treks.",
      pricePerNight: "$120",
      starRating: 4
    },
    dailyPlan: [
      { day: 1, theme: "Arrival & Orientation", placesToVisit: ["Base Camp", "Mountain Ridge"], activities: ["Trekking", "Sunset Photography"], foodRecommendations: [{ name: "Peak Cafe", type: "Local", description: "Hearty stews for hikers." }], estimatedDailyCost: "$100" },
      { day: 2, theme: "River Rapids", placesToVisit: ["Crystal Falls", "Blue River"], activities: ["Rafting", "Swimming"], foodRecommendations: [{ name: "Riverside Grill", type: "BBQ", description: "Fresh grilled trout." }], estimatedDailyCost: "$150" },
      { day: 3, theme: "High Sky Zip", placesToVisit: ["Pine Valley", "Eagle's Nest"], activities: ["Ziplining", "Bird Watching"], foodRecommendations: [{ name: "Sky Deck", type: "Light Bites", description: "Sandwiches with a view." }], estimatedDailyCost: "$120" }
    ]
  },
  luxury: {
    tripName: "Opulent Retreat",
    estimatedTotalCost: "$5,400",
    hotelRecommendation: {
      name: "The Royal Belvedere",
      description: "Gold-leaf interiors and 24/7 personal butler service.",
      pricePerNight: "$850",
      starRating: 5
    },
    dailyPlan: [
      { day: 1, theme: "VIP Welcome", placesToVisit: ["Main Square", "Grand Opera"], activities: ["Private Tour", "Orchestra Night"], foodRecommendations: [{ name: "L'Etoile", type: "Fine Dining", description: "Michelin-star French cuisine." }], estimatedDailyCost: "$600" },
      { day: 2, theme: "Spa & Serenity", placesToVisit: ["Azure Spa", "Royal Gardens"], activities: ["Wellness Treatment", "Afternoon Tea"], foodRecommendations: [{ name: "Garden Terrace", type: "Gourmet", description: "Exotic tea and pastries." }], estimatedDailyCost: "$450" },
      { day: 3, theme: "Exclusive Cruise", placesToVisit: ["Bay Area", "Private Island"], activities: ["Yacht Sailing", "Diving"], foodRecommendations: [{ name: "Ocean Prime", type: "Seafood", description: "Caviar and fresh lobster." }], estimatedDailyCost: "$800" }
    ]
  },
  family: {
    tripName: "Universal Family Magic",
    estimatedTotalCost: "$2,200",
    hotelRecommendation: {
      name: "Family Fun Resort & Spa",
      description: "Features a massive waterpark and dedicated kids' club.",
      pricePerNight: "$240",
      starRating: 4
    },
    dailyPlan: [
      { day: 1, theme: "Theme Park Day", placesToVisit: ["Fantasy Land", "Adventure World"], activities: ["Rollercoasters", "Character Meet"], foodRecommendations: [{ name: "Bumper Burger", type: "Casual", description: "Classic family favorites." }], estimatedDailyCost: "$300" },
      { day: 2, theme: "Interactive Museum", placesToVisit: ["Science Discovery", "Zoo"], activities: ["VR Exhibits", "Animal Feeding"], foodRecommendations: [{ name: "Picnic Spot", type: "Health", description: "Nutritious snack boxes." }], estimatedDailyCost: "$180" },
      { day: 3, theme: "Beach Games", placesToVisit: ["Sunny Coast", "Water Park"], activities: ["Sandcastle Building", "Slides"], foodRecommendations: [{ name: "Shore Cafe", type: "Kids Choice", description: "Pizzas and shakes." }], estimatedDailyCost: "$200" }
    ]
  }
};

export default function AIPlannerPage() {
  const [destination, setDestination] = useState('');
  const [budget, setBudget] = useState('medium');
  const [days, setDays] = useState(3);
  const [type, setType] = useState('adventure');
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isSaved, setIsSaved] = useState(false);
  
  const { toast } = useToast();
  const { savePlan, user } = useLocalStore();

  const loadingSteps = [
    "Analyzing your travel style...",
    "Searching for hidden gems...",
    "Calculating estimated costs...",
    "Curating local food spots...",
    "Generating your smart travel plan..."
  ];

  const handlePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please enter a destination.' });
      return;
    }
    setLoading(true);
    setResult(null);
    setIsSaved(false);

    let stepIdx = 0;
    const interval = setInterval(() => {
      setLoadingText(loadingSteps[stepIdx]);
      stepIdx++;
      if (stepIdx >= loadingSteps.length) clearInterval(interval);
    }, 800);

    // Simulate AI generation
    setTimeout(() => {
      const template = TEMPLATES[type.toLowerCase()] || TEMPLATES.adventure;
      setResult({
        ...template,
        tripName: `${destination} ${template.tripName}`,
        destination: destination
      });
      setLoading(false);
      clearInterval(interval);
    }, 4500);
  };

  const handleSave = () => {
    if (!user) {
      toast({ title: "Login Required", description: "Please login to save your AI plans." });
      return;
    }
    if (result) {
      savePlan({
        tripName: result.tripName,
        destination: destination,
        estimatedTotalCost: result.estimatedTotalCost,
        dailyPlan: result.dailyPlan,
        hotelRecommendation: result.hotelRecommendation
      });
      setIsSaved(true);
      toast({ title: "Plan Saved!", description: "You can find it in your dashboard." });
    }
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Planner Sidebar */}
        <div className="lg:w-1/3 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-headline font-bold flex items-center gap-3">
              <Sparkles className="text-primary w-8 h-8" />
              AI Trip <span className="text-primary">Planner</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Smart travel templates designed by AI for your perfect getaway.
            </p>
          </div>

          <form onSubmit={handlePlan} className="glass-card p-8 rounded-3xl space-y-8">
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Destination
              </label>
              <Input 
                placeholder="e.g. Kyoto, Japan" 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="bg-background/50 border-border h-12 text-lg rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Trip Duration ({days} days)
              </label>
              <Slider 
                value={[days]} 
                onValueChange={(val) => setDays(val[0])}
                min={1} 
                max={10} 
                step={1}
                className="py-4"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Wallet className="w-4 h-4" /> Budget Range
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Low', 'Medium', 'High'].map((b) => (
                  <Button
                    key={b}
                    type="button"
                    variant={budget.toLowerCase() === b.toLowerCase() ? 'default' : 'outline'}
                    onClick={() => setBudget(b.toLowerCase())}
                    className="rounded-xl border-border h-11"
                  >
                    {b}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Footprints className="w-4 h-4" /> Travel Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Adventure', 'Relaxing', 'Family', 'Solo', 'Luxury'].map((t) => (
                  <Button
                    key={t}
                    type="button"
                    variant={type.toLowerCase() === t.toLowerCase() ? 'default' : 'outline'}
                    onClick={() => setType(t.toLowerCase())}
                    className="rounded-xl border-border h-11"
                  >
                    {t}
                  </Button>
                ))}
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-14 bg-gradient-primary text-lg font-bold rounded-2xl shadow-xl shadow-primary/20"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                'Generate Itinerary'
              )}
            </Button>
          </form>

          <div className="bg-primary/5 p-6 rounded-3xl border border-primary/20 flex gap-4">
            <Lightbulb className="text-primary w-6 h-6 shrink-0" />
            <p className="text-xs text-muted-foreground italic leading-relaxed">
              Try selection "Luxury" for top-tier hotel suggestions or "Adventure" for intense hiking routes.
            </p>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:w-2/3">
          {!result && !loading && (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center space-y-6 glass-card rounded-[3rem] p-12 border-dashed border-2">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-primary" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-headline font-bold">Your Itinerary will appear here</h2>
                <p className="text-muted-foreground max-w-sm">
                  We use smart templates to build your dream trip in seconds.
                </p>
              </div>
            </div>
          )}

          {loading && (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center space-y-8">
              <div className="relative">
                <div className="w-32 h-32 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-primary" />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-headline font-bold animate-pulse">{loadingText}</h2>
                <div className="flex gap-2 justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                </div>
              </div>
            </div>
          )}

          {result && (
            <div className="animate-fade-in space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-4xl font-headline font-bold text-gradient">{result.tripName}</h2>
                  <p className="text-muted-foreground flex items-center gap-2 text-lg">
                    Estimated Cost: <span className="text-foreground font-bold">{result.estimatedTotalCost}</span>
                  </p>
                </div>
                <Button 
                  onClick={handleSave}
                  disabled={isSaved}
                  variant={isSaved ? "default" : "outline"} 
                  className={`rounded-xl h-12 gap-2 ${isSaved ? 'bg-green-500 hover:bg-green-600 border-none' : ''}`}
                >
                  {isSaved ? (
                    <><CheckCircle className="w-4 h-4" /> Plan Saved</>
                  ) : (
                    <><Save className="w-4 h-4" /> Save Plan</>
                  )}
                </Button>
              </div>

              {/* Hotel Rec */}
              <Card className="glass-card border-none rounded-3xl overflow-hidden shadow-2xl">
                <CardHeader className="bg-primary/10 border-b border-primary/20 p-6">
                  <div className="flex items-center gap-3">
                    <Hotel className="text-primary w-6 h-6" />
                    <div>
                      <CardTitle className="text-xl">Recommended Stay</CardTitle>
                      <CardDescription>Based on your {type} style</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-bold">{result.hotelRecommendation.name}</h3>
                      <div className="flex text-yellow-400">
                        {Array.from({ length: result.hotelRecommendation.starRating }).map((_, i) => (
                          <span key={i}>★</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground text-lg leading-relaxed">{result.hotelRecommendation.description}</p>
                    <p className="text-xl font-bold">{result.hotelRecommendation.pricePerNight} <span className="text-sm font-normal text-muted-foreground">/ night</span></p>
                  </div>
                </CardContent>
              </Card>

              {/* Day Tabs */}
              <Tabs defaultValue="day-1" className="w-full">
                <TabsList className="bg-card/50 p-1 rounded-2xl h-14 w-full grid grid-cols-3 md:grid-cols-5 gap-1">
                  {result.dailyPlan.map((day: any) => (
                    <TabsTrigger 
                      key={day.day} 
                      value={`day-${day.day}`}
                      className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white"
                    >
                      Day {day.day}
                    </TabsTrigger>
                  ))}
                </TabsList>
                
                {result.dailyPlan.map((day: any) => (
                  <TabsContent key={day.day} value={`day-${day.day}`} className="mt-8 space-y-6 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <h3 className="text-3xl font-headline font-bold">{day.theme}</h3>
                      <div className="glass px-4 py-1.5 rounded-full text-sm font-bold border-primary/20">
                        Budget: {day.estimatedDailyCost}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Places & Activities */}
                      <div className="glass-card p-8 rounded-3xl space-y-6">
                        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                          <MapPin className="text-primary w-6 h-6" />
                          <h4 className="text-xl font-bold">Explore</h4>
                        </div>
                        <ul className="space-y-4">
                          {day.placesToVisit.map((place: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                              <span className="text-lg text-foreground/90 font-medium">{place}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Food */}
                      <div className="glass-card p-8 rounded-3xl space-y-6">
                        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                          <Utensils className="text-primary w-6 h-6" />
                          <h4 className="text-xl font-bold">Foodie Recs</h4>
                        </div>
                        <div className="space-y-6">
                          {day.foodRecommendations.map((food: any, idx: number) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <h5 className="font-bold text-lg">{food.name}</h5>
                                <span className="text-[10px] uppercase font-black text-primary bg-primary/10 px-2 py-0.5 rounded-md">{food.type}</span>
                              </div>
                              <p className="text-muted-foreground text-sm leading-relaxed">{food.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
