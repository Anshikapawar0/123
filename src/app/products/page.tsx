
import ProductCard from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Product } from '@/lib/cart-context';

export default function ProductsPage() {
  const scooters: Product[] = [
    {
      id: 's1',
      name: 'Sarle Model X',
      price: 85000,
      image: PlaceHolderImages.find(i => i.id === 'scooter-1')?.imageUrl || '',
      type: 'scooter',
      range: '120 km',
      battery: 'Lithium-ion 3.2kWh'
    },
    {
      id: 's2',
      name: 'Sarle City Lite',
      price: 65000,
      image: PlaceHolderImages.find(i => i.id === 'scooter-2')?.imageUrl || '',
      type: 'scooter',
      range: '85 km',
      battery: 'Lead-acid 1.8kWh'
    },
    {
      id: 's3',
      name: 'Sarle Pro Max',
      price: 115000,
      image: PlaceHolderImages.find(i => i.id === 'scooter-3')?.imageUrl || '',
      type: 'scooter',
      range: '180 km',
      battery: 'Smart Li-Po 4.5kWh'
    }
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <h1 className="text-4xl font-bold mb-4">Electric Scooters</h1>
          <p className="text-muted-foreground">Discover our lineup of eco-friendly scooters designed for performance and efficiency.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scooters.map((scooter) => (
            <ProductCard key={scooter.id} product={scooter} />
          ))}
        </div>
      </div>
    </div>
  );
}
