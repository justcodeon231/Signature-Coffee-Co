'use client';

import { Instagram, Facebook, Twitter, MapPin, Clock, Mail, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-coffee-900 text-white pt-24 pb-32">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <h3 className="text-3xl font-serif mb-6">Signature Coffee Co</h3>
            <p className="text-white/50 mb-8 leading-relaxed">
              East London&apos;s favourite neighbourhood coffee experience. Specialty coffee, handcrafted breakfasts, and fresh pastries.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-coffee-100 hover:text-coffee-900 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-coffee-100 hover:text-coffee-900 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-coffee-100 hover:text-coffee-900 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a href="#" className="hover:text-coffee-100 transition-colors">Our Menu</a></li>
              <li><a href="#" className="hover:text-coffee-100 transition-colors">Events</a></li>
              <li><a href="#" className="hover:text-coffee-100 transition-colors">Private Bookings</a></li>
              <li><a href="#" className="hover:text-coffee-100 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-coffee-100 transition-colors">Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Trading Hours</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li className="flex justify-between"><span>Mon - Fri</span> <span>07:00 - 17:00</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>08:00 - 14:00</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>08:00 - 13:00</span></li>
              <li className="flex justify-between"><span>Public Hol.</span> <span>08:00 - 13:00</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Join Our Community</h4>
            <p className="text-white/50 text-sm mb-6">Stay updated with weekly specials and community events via WhatsApp.</p>
            <a 
              href="https://wa.me/27662144637?text=Hi%20Signature%20Coffee%20Co,%20I'd%20like%20to%20join%20your%20WhatsApp%20community%20for%20updates!"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-coffee-100 text-coffee-900 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Join Community
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-6 items-center">
          <p className="text-white/40 text-xs">
            © 2026 Signature Coffee Co. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
