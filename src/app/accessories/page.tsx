
import ProductCard from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Product } from '@/lib/cart-context';

export default function AccessoriesPage() {
  const accessories: Product[] = [
    {
      id: 'a1',
      name: 'Sarle Smart Helmet',
      price: 4500,
      image: PlaceHolderImages.find(i => i.id === 'accessory-helmet')?.imageUrl || '',
      type: 'accessory'
    },
    {
      id: 'a2',
      name: 'Fast Charger Pro',
      price: 2800,
      image: PlaceHolderImages.find(i => i.id === 'accessory-charger')?.imageUrl || '',
      type: 'accessory'
    },
    {
      id: 'a3',
      name: 'All-Weather Cover',
      price: 1200,
      image: PlaceHolderImages.find(i => i.id === 'accessory-cover')?.imageUrl || '',
      type: 'accessory'
    }
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <h1 className="text-4xl font-bold mb-4">Rider Accessories</h1>
          <p className="text-muted-foreground">Enhance your riding experience with our range of high-quality accessories.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accessories.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
