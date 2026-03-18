
import { Zap, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-card mt-20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Zap className="h-8 w-8 text-primary fill-primary" />
              <span className="text-xl font-bold">Sarle <span className="text-primary">e-Scooters</span></span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium electric scooters for the modern urban rider. Join the green revolution with Sarle Automobile.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 hover:text-primary cursor-pointer" />
              <Twitter className="h-5 w-5 hover:text-primary cursor-pointer" />
              <Instagram className="h-5 w-5 hover:text-primary cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/products" className="hover:text-primary">Electric Scooters</Link></li>
              <li><Link href="/accessories" className="hover:text-primary">Accessories</Link></li>
              <li><Link href="/book-test-ride" className="hover:text-primary">Book a Test Ride</Link></li>
              <li><Link href="/about" className="hover:text-primary">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Customer Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-primary">FAQs</Link></li>
              <li><Link href="/warranty" className="hover:text-primary">Warranty Info</Link></li>
              <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold mb-4">Store Info</h3>
            <div className="flex items-start gap-3 text-sm text-muted-foreground">
              <MapPin className="h-5 w-5 text-primary shrink-0" />
              <p>SARLE AUTOMOBILE, Chowk, Badora, Betul, MP 460001</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Phone className="h-5 w-5 text-primary" />
              <p>+91 98765 43210</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Mail className="h-5 w-5 text-primary" />
              <p>info@sarle-ev.com</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} SARLE AUTOMOBILE ELECTRIC SCOOTER. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
