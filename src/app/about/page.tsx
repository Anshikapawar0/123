
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Leaf, Zap, Shield, Target } from 'lucide-react';

export default function AboutPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-scooter');

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold leading-tight">Driving the <span className="text-primary">EV Revolution</span> in Betul.</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded at the heart of Badora, Betul, SARLE AUTOMOBILE has quickly become the trusted name for electric mobility in Madhya Pradesh. 
              Our mission is simple: to make clean, efficient, and affordable transportation accessible to everyone.
            </p>
            <p className="text-muted-foreground">
              We believe that the future of commuting is silent, emission-free, and powered by smart technology. By bringing world-class electric scooters to our local community, we are reducing our carbon footprint one ride at a time.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
            {heroImg?.imageUrl && (
              <Image 
                src={heroImg.imageUrl} 
                alt="Our Dealership" 
                fill 
                className="object-cover"
              />
            )}
          </div>
        </div>

        {/* Mission/Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { 
              icon: Target, 
              title: "Our Mission", 
              desc: "To accelerate the adoption of electric vehicles by providing premium products and exceptional local service." 
            },
            { 
              icon: Leaf, 
              title: "Eco Commitment", 
              desc: "Promoting sustainable transportation to preserve the natural beauty of Betul and the surrounding region." 
            },
            { 
              icon: Shield, 
              title: "Local Trust", 
              desc: "As a homegrown business, we prioritize the relationships we build with our community above all else." 
            }
          ].map((item, i) => (
            <div key={i} className="glass-card p-10 rounded-3xl text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Team/Founder Placeholder */}
        <div className="text-center max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">Visit Our Showroom</h2>
          <p className="text-muted-foreground">
            Experience our lineup firsthand. Our expert staff at SARLE AUTOMOBILE is ready to guide you through your transition to electric mobility.
          </p>
          <div className="bg-card p-6 rounded-2xl border border-border inline-block">
            <p className="font-bold">SARLE AUTOMOBILE</p>
            <p className="text-sm text-muted-foreground">Chowk, Badora, Betul, MP 460001</p>
          </div>
        </div>
      </div>
    </div>
  );
}
