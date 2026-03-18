
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, BatteryCharging, Leaf, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-scooter');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImg?.imageUrl && (
            <Image
              src={heroImg.imageUrl}
              alt="Hero background"
              fill
              className="object-cover opacity-30"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-primary/10 text-primary border border-primary/20 animate-fade-in">
              <Zap className="h-4 w-4 mr-2" />
              The Future of Mobility is Here
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Ride Smart,<br /> 
              <span className="text-primary">Ride Electric ⚡</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              Experience the silence and power of emission-free transportation. 
              Sarle Automobile brings premium electric scooters to Betul.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/products">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full font-semibold">
                  View Models
                </Button>
              </Link>
              <Link href="/book-test-ride">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full font-semibold">
                  Book a Test Ride
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-bold">Why Choose Sarle e-Scooters?</h2>
            <p className="text-muted-foreground">Designed for the urban explorer, built for reliability.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: 'Eco-Friendly', desc: 'Zero emissions, 100% green energy mobility.' },
              { icon: BatteryCharging, title: 'Quick Charging', desc: 'Up to 80% charge in just 60 minutes.' },
              { icon: ShieldCheck, title: '3-Year Warranty', desc: 'Comprehensive coverage for peace of mind.' },
              { icon: Zap, title: 'Smart Connect', desc: 'Mobile app integration for ride analytics.' },
            ].map((feature, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl hover:border-primary/50 transition-all duration-300 group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Banner */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 border border-white/10">
            <div className="max-w-xl space-y-6">
              <h2 className="text-4xl font-bold">Maximize Your Range with AI</h2>
              <p className="text-lg text-muted-foreground">
                Try our new AI Eco-Driving Assistant! Get personalized tips on how to get the most mileage out of your Sarle e-scooter and learn about your environmental impact.
              </p>
              <Link href="/eco-assistant">
                <Button size="lg" className="rounded-full">
                  Meet the Assistant <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative w-full md:w-1/3 aspect-square max-w-sm">
               <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
               <Zap className="w-full h-full text-primary opacity-20 relative z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section Placeholder */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Riders Say</h2>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map(s => <span key={s} className="text-primary text-2xl">★</span>)}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Rahul S.', review: 'The Sarle Model X has completely changed my commute. Smooth, quiet, and I save so much on fuel!' },
              { name: 'Priya K.', review: 'Excellent service from the Betul dealership. They helped me find the perfect scooter for my city trips.' },
              { name: 'Amit M.', review: 'The battery range is exactly as advertised. Built quality is top-notch. Highly recommended!' },
            ].map((r, i) => (
              <div key={i} className="bg-background/50 p-6 rounded-xl border border-border">
                <p className="italic text-muted-foreground mb-4">"{r.review}"</p>
                <p className="font-semibold text-primary">{r.name}</p>
                <p className="text-xs text-muted-foreground">Verified Rider</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
