
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Battery, Ruler, ShoppingCart } from 'lucide-react';
import { Product, useCart } from '@/lib/cart-context';
import { toast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Card className="overflow-hidden glass-card group flex flex-col h-full hover:border-primary/50 transition-all duration-300">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] overflow-hidden">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          )}
          {!product.image && (
            <div className="absolute inset-0 bg-muted flex items-center justify-center">
              <Zap className="h-12 w-12 text-primary opacity-20" />
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm border-none">
              {product.type === 'scooter' ? 'EV Scooter' : 'Accessory'}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow space-y-4">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-bold">{product.name}</CardTitle>
          <p className="text-lg font-bold text-primary">₹{product.price.toLocaleString()}</p>
        </div>

        {product.type === 'scooter' && (
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Ruler className="h-4 w-4 text-primary" />
              <span>{product.range} Range</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Battery className="h-4 w-4 text-primary" />
              <span>{product.battery}</span>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="p-6 pt-0 gap-3">
        <Button onClick={handleAddToCart} className="w-full rounded-full gap-2">
          <ShoppingCart className="h-4 w-4" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
