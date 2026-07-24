'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Briefcase, PartyPopper, Heart, Calendar, Send } from 'lucide-react';

const options = [
  { title: 'Business Meetings', icon: Briefcase, desc: 'Quiet spaces for focused discussions.' },
  { title: 'Birthdays', icon: PartyPopper, desc: 'Celebrate your special day with us.' },
  { title: 'Networking', icon: Users, desc: 'The perfect hub for local creatives.' },
  { title: 'Bible Studies', icon: Heart, desc: 'Peaceful environment for group study.' },
];

export default function PrivateBookings() {
  const [formData, setFormData] = useState({
    name: '',
    event: 'Business Meeting',
    date: '',
    guests: '',
    message: ''
  });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Signature Coffee Co,\n\nI'd like to inquire about a Private Booking:\n\nName: ${formData.name}\nEvent Type: ${formData.event}\nPreferred Date: ${formData.date}\nEst. Guests: ${formData.guests}\n\nNotes: ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/27662144637?text=${encodedText}`, '_blank');
  };

  return (
    <section className="py-24 bg-coffee-900 text-white overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-coffee-800 -skew-x-12 translate-x-1/4 z-0 opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Host Your Next Event At Signature Coffee Co</h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl">
              From creative workshops to intimate celebrations, our space adapts to your needs. We offer custom catering, specialty coffee service, and a warm neighborhood atmosphere.
            </p>
            
            <form onSubmit={handleWhatsAppSubmit} className="space-y-4 bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-sm">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name" 
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-coffee-100 transition-colors text-sm" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Event Type</label>
                  <select 
                    value={formData.event}
                    onChange={(e) => setFormData({ ...formData, event: e.target.value })}
                    className="w-full px-6 py-4 bg-coffee-800 border border-white/10 rounded-2xl focus:outline-none focus:border-coffee-100 transition-colors text-sm appearance-none"
                  >
                    <option>Business Meeting</option>
                    <option>Birthday</option>
                    <option>Workshop</option>
                    <option>Networking</option>
                    <option>Bible Study</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Preferred Date</label>
                  <input 
                    type="date" 
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-coffee-100 transition-colors text-sm" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Guests</label>
                  <input 
                    type="number" 
                    placeholder="Estimated Guests" 
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-coffee-100 transition-colors text-sm" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Notes</label>
                <textarea 
                  rows={3} 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your event..." 
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-coffee-100 transition-colors resize-none text-sm" 
                />
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-coffee-100 text-coffee-900 rounded-2xl font-bold uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl shadow-black/20 mt-4"
              >
                Inquire via WhatsApp <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
                alt="Private Booking Space"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute -bottom-6 -left-6 bg-accent-sage p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="text-white text-3xl font-serif mb-1 italic">&quot;The perfect atmosphere for our creative workshop.&quot;</p>
              <p className="text-white/70 text-sm uppercase tracking-widest font-bold">&mdash; Local Creative Studio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
