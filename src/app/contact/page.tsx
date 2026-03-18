
"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';

export default function ContactPage() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hi Sarle e-Scooters, I have an inquiry!', '_blank');
  };

  return (
    <div className="py-16 container mx-auto px-4">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="text-muted-foreground text-lg">We're here to help you ride electric.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-card border-none">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">Call Us</h3>
                <p className="text-sm text-muted-foreground">+91 98765 43210</p>
              </CardContent>
            </Card>

            <Card className="glass-card border-none">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">Email Us</h3>
                <p className="text-sm text-muted-foreground">info@sarle-ev.com</p>
              </CardContent>
            </Card>

            <Card className="glass-card border-none md:col-span-2">
              <CardContent className="p-8 space-y-4 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">Visit Showroom</h3>
                <p className="text-sm text-muted-foreground">
                  SARLE AUTOMOBILE, Chowk, Badora, Betul, Madhya Pradesh 460001, India
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-primary/5 border border-primary/20 overflow-hidden">
            <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" /> Chat on WhatsApp
                </h3>
                <p className="text-sm text-muted-foreground">Instant support for sales & bookings.</p>
              </div>
              <Button onClick={handleWhatsApp} className="rounded-full bg-[#25D366] hover:bg-[#128C7E] border-none text-white font-bold h-12 px-8">
                Message Now
              </Button>
            </CardContent>
          </Card>

          <div className="flex items-center gap-4 text-muted-foreground p-6 rounded-2xl border border-white/5 bg-card/30">
            <Clock className="h-6 w-6 text-primary" />
            <div>
              <p className="font-bold text-foreground">Showroom Hours</p>
              <p className="text-sm">Monday — Sunday: 10:00 AM - 8:00 PM</p>
            </div>
          </div>
        </div>

        <Card className="glass-card">
          <CardContent className="p-8">
            <form className="space-y-6">
              <h2 className="text-2xl font-bold">Send a Message</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Rahul" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="rahul@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Inquiry about Model X" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="How can we help you today?" className="min-h-[150px]" />
              </div>
              <Button className="w-full h-12 rounded-full font-bold">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="mt-20 h-[450px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
        <div className="absolute inset-0 bg-muted flex items-center justify-center">
          <div className="text-center space-y-4 p-8">
            <MapPin className="h-12 w-12 text-primary mx-auto opacity-50" />
            <h3 className="text-xl font-bold">Google Maps Integration</h3>
            <p className="text-muted-foreground max-w-sm">
              In a production app, the Google Maps iframe for SARLE AUTOMOBILE, Betul would be embedded here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
