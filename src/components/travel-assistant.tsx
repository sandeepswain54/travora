
'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

type Message = {
  role: 'user' | 'bot';
  text: string;
  time: string;
};

export function TravelAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hello! I am your AI Travel Assistant. How can I help you plan your next adventure?', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = { 
      role: 'user', 
      text: input, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulated responses
    setTimeout(() => {
      let botResponse = "That sounds exciting! I can help you find flights or hotels for that.";
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes('bali')) botResponse = "Bali is beautiful! I recommend Ubud for culture and Seminyak for beaches.";
      else if (lowerInput.includes('hotel')) botResponse = "I have some premium hotel recommendations in Tokyo and Paris. Would you like to see them?";
      else if (lowerInput.includes('price') || lowerInput.includes('budget')) botResponse = "We have options ranging from budget-friendly $500 trips to luxury $5000 experiences.";
      else if (lowerInput.includes('weather')) botResponse = "Right now, Kyoto is perfect at 22°C. Ideal for exploring temples!";
      
      const botMsg: Message = { 
        role: 'bot', 
        text: botResponse, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {!isOpen && (
        <Button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-gradient-primary shadow-2xl hover:scale-110 transition-transform group"
        >
          <Sparkles className="w-8 h-8 text-white group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-background">1</span>
        </Button>
      )}

      {isOpen && (
        <Card className="w-[380px] h-[550px] glass-card border-none rounded-[2rem] overflow-hidden flex flex-col shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
          <CardHeader className="bg-gradient-primary p-6 text-white flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-lg">Travel Assistant</CardTitle>
                <p className="text-[10px] text-white/70 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> Always Online
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/10 rounded-full">
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 p-0 flex flex-col overflow-hidden bg-background/50">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'user' ? 'bg-primary' : 'bg-accent/20'}`}>
                        {m.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-accent" />}
                      </div>
                      <div className="space-y-1">
                        <div className={`p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-card text-foreground rounded-tl-none'}`}>
                          {m.text}
                        </div>
                        <p className={`text-[9px] text-muted-foreground ${m.role === 'user' ? 'text-right' : 'text-left'}`}>{m.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex gap-3 max-w-[80%]">
                      <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-accent" />
                      </div>
                      <div className="bg-card p-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
                        <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-white/5 bg-card/30">
              <div className="flex gap-2">
                <Input 
                  placeholder="Type your message..." 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="bg-background/50 border-none rounded-xl h-11"
                />
                <Button onClick={handleSend} className="bg-primary rounded-xl w-11 h-11 p-0 shrink-0">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
