
"use client";

import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCompleted(true);
      clearCart();
      toast({
        title: "Order Placed Successfully",
        description: "Our executive will contact you for delivery details.",
      });
    }, 2000);
  };

  if (cart.length === 0 && !completed) {
    return (
      <div className="py-32 container mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">No Items to Checkout</h1>
        <Link href="/products">
          <Button className="rounded-full">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="py-32 container mx-auto px-4 max-w-lg text-center space-y-8">
        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary">
          <CheckCircle2 className="h-12 w-12" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Order Confirmed!</h1>
          <p className="text-muted-foreground">
            Thank you for choosing Sarle e-Scooters. Your order has been placed and our team in Betul is preparing it. We will call you within 24 hours to schedule delivery or pickup.
          </p>
        </div>
        <div className="p-6 bg-card rounded-2xl border border-white/5 text-left space-y-2">
          <p className="text-sm font-semibold uppercase text-primary">Next Steps</p>
          <p className="text-sm text-muted-foreground">• Receive a confirmation call</p>
          <p className="text-sm text-muted-foreground">• Complete document verification</p>
          <p className="text-sm text-muted-foreground">• Final payment (if not fully paid online)</p>
          <p className="text-sm text-muted-foreground">• Home delivery or store pickup</p>
        </div>
        <Link href="/">
          <Button variant="outline" className="rounded-full px-8">Return Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-16 container mx-auto px-4">
      <h1 className="text-4xl font-bold mb-12">Checkout</h1>
      
      <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>1. Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="Rahul" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Sharma" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="rahul@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number</Label>
                <Input id="phone" type="tel" placeholder="+91 9876543210" required />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>2. Delivery Preference</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup defaultValue="pickup">
                <div className="flex items-center space-x-2 border border-white/5 p-4 rounded-xl cursor-pointer hover:bg-white/5">
                  <RadioGroupItem value="pickup" id="pickup" />
                  <Label htmlFor="pickup" className="flex-grow cursor-pointer">
                    <span className="font-bold block">Self Pickup</span>
                    <span className="text-sm text-muted-foreground">Pick up from Sarle Automobile, Betul (FREE)</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-white/5 p-4 rounded-xl cursor-pointer hover:bg-white/5 mt-4">
                  <RadioGroupItem value="delivery" id="delivery" />
                  <Label htmlFor="delivery" className="flex-grow cursor-pointer">
                    <span className="font-bold block">Home Delivery</span>
                    <span className="text-sm text-muted-foreground">Doorstep delivery in Betul within 48 hours</span>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>3. Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup defaultValue="upi">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 border border-white/5 p-4 rounded-xl">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi" className="font-bold cursor-pointer">UPI (GPay / PhonePe / Paytm)</Label>
                  </div>
                  <div className="flex items-center space-x-2 border border-white/5 p-4 rounded-xl">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="font-bold cursor-pointer">Debit / Credit Card</Label>
                  </div>
                  <div className="flex items-center space-x-2 border border-white/5 p-4 rounded-xl">
                    <RadioGroupItem value="net" id="net" />
                    <Label htmlFor="net" className="font-bold cursor-pointer">Net Banking</Label>
                  </div>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card sticky top-24">
            <CardContent className="p-8 space-y-6">
              <h2 className="text-2xl font-bold">Order Detail</h2>
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.name} x {item.quantity}</span>
                    <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="pt-4 border-t border-white/10 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary">₹{totalPrice.toLocaleString()}</span>
                </div>
              </div>
              <Button type="submit" className="w-full h-14 rounded-full mt-4 font-bold" disabled={loading}>
                {loading ? "Processing..." : "Pay & Complete Order"}
              </Button>
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" /> 
                Secure 256-bit encrypted transaction
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
