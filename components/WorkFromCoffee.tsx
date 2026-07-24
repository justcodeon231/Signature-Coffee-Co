'use client';

import { motion } from 'motion/react';
import { Wifi, Zap, Wind, Coffee, Sofa } from 'lucide-react';

const amenities = [
  { title: 'Fast Fibre WiFi', desc: 'Uninterrupted high-speed connectivity.', icon: Wifi },
  { title: 'Charging Ports', desc: 'Power outlets at every corner.', icon: Zap },
  { title: 'Quiet Environment', desc: 'Minimal noise for maximum focus.', icon: Wind },
  { title: 'Great Coffee', desc: 'The fuel your brain needs.', icon: Coffee },
  { title: 'Comfortable Seating', desc: 'Ergonomic spots for long sessions.', icon: Sofa },
];

export default function WorkFromCoffee() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-coffee-700 rounded-xl p-12 md:p-16 overflow-hidden relative text-center flex flex-col items-center">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-white leading-tight">Work From Coffee?</h2>
            <p className="text-white/70 text-sm mb-8 leading-relaxed">
              Power sockets at every table + 100Mbps Fibre. Join our community of remote workers and students in the ultimate productive sanctuary.
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
              {amenities.map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-accent-sand" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{item.title}</span>
                </div>
              ))}
            </div>
            
            <button className="text-accent-sand text-xs font-bold uppercase tracking-widest underline decoration-2 underline-offset-8 hover:text-white transition-colors">
              View Workspace Details
            </button>
          </div>
          
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#fff_1px,transparent_0)] bg-[length:20px_20px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
