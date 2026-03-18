
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { Calendar as CalendarIcon, Phone, User, CheckCircle2 } from 'lucide-react';

export default function BookTestRidePage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast({
        title: "Booking Successful",
        description: "Your test ride has been scheduled. We'll contact you soon!",
      });
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="py-32 container mx-auto px-4 max-w-md text-center space-y-6">
        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-bold">See You Soon!</h1>
        <p className="text-muted-foreground">
          Your test ride request for the <b>Sarle Model X</b> has been received. Our team at the Betul dealership will call you to confirm the time.
        </p>
        <div className="pt-4">
          <Button variant="outline" className="rounded-full" onClick={() => setSubmitted(false)}>
            Book Another Ride
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl font-bold">Experience the Future</h1>
          <p className="text-muted-foreground text-lg">
            Schedule a free test ride at our Betul dealership today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Reservation Form</CardTitle>
              <CardDescription>Fill in your details to reserve a time slot.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="name" placeholder="John Doe" className="pl-10" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="phone" type="tel" placeholder="+91 9876543210" className="pl-10" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model">Scooter Model</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="model-x">Sarle Model X (Sporty)</SelectItem>
                        <SelectItem value="city-lite">Sarle City Lite (Compact)</SelectItem>
                        <SelectItem value="pro-max">Sarle Pro Max (Long Range)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date</Label>
                    <Input id="date" type="date" required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 rounded-full font-bold" disabled={loading}>
                  {loading ? "Processing..." : "Confirm Reservation"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold">What to bring?</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span>Valid Two-Wheeler Driving License</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span>A valid ID Proof (Aadhar/Voter ID)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span>A helmet (we also provide sanitized helmets)</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
              <h3 className="font-bold text-primary">Dealer Location</h3>
              <p className="text-sm">SARLE AUTOMOBILE, Chowk, Badora, Betul, Madhya Pradesh 460001</p>
              <p className="text-sm font-medium">Open: 10:00 AM - 8:00 PM (All Days)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
