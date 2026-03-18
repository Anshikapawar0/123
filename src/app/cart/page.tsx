
"use client";

import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="py-32 container mx-auto px-4 text-center space-y-6">
        <div className="flex justify-center">
          <ShoppingBag className="h-24 w-24 text-muted-foreground opacity-20" />
        </div>
        <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Look like you haven't added any electric scooters or accessories yet.
        </p>
        <Link href="/products">
          <Button className="rounded-full px-8">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-16 container mx-auto px-4">
      <h1 className="text-4xl font-bold mb-12">Shopping Cart ({totalItems})</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <Card key={item.id} className="overflow-hidden bg-card/50 border-white/5">
              <CardContent className="p-4 flex gap-6">
                <div className="relative w-32 aspect-square rounded-lg overflow-hidden shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-col justify-between flex-grow py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">{item.type}</p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="text-sm font-medium">Quantity: {item.quantity}</div>
                    <div className="text-xl font-bold text-primary">₹{(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="glass-card">
            <CardContent className="p-8 space-y-6">
              <h2 className="text-2xl font-bold">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="text-primary font-medium">FREE</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary">₹{totalPrice.toLocaleString()}</span>
                </div>
              </div>
              <Link href="/checkout">
                <Button className="w-full h-14 text-lg rounded-full mt-4 font-bold shadow-lg shadow-primary/20">
                  Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
          <p className="text-xs text-center text-muted-foreground px-4">
            *Prices inclusive of GST. Financing options available at dealership.
          </p>
        </div>
      </div>
    </div>
  );
}
