'use client';

import { motion } from 'motion/react';
import { Calendar, MapPin, Music, Palette, BookOpen, Mic2, ChevronRight } from 'lucide-react';

const events = [
  { title: 'Friday Live Music', date: 'Friday, 18:00', icon: Music, image: 'https://images.unsplash.com/photo-1514525253361-bee8718a74a2?q=80&w=1964&auto=format&fit=crop' },
  { title: 'Coffee Tastings', date: 'Saturday, 10:00', icon: Palette, image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Paint & Sip', date: 'Last Thursday, 19:00', icon: Palette, image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2080&auto=format&fit=crop' },
  { title: 'Book Club', date: 'Monthly Sunday, 15:00', icon: BookOpen, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1948&auto=format&fit=crop' },
  { title: 'Open Mic Night', date: 'First Wed, 19:00', icon: Mic2, image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070&auto=format&fit=crop' },
];

export default function Events() {
  const handleReserve = (eventTitle: string) => {
    const text = `Hi Signature Coffee Co, I'd like to reserve a spot for the "${eventTitle}" event!`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/27662144637?text=${encodedText}`, '_blank');
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-l-4 border-accent-sand pl-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-serif mb-4 leading-tight">Berea Local Events</h2>
            <p className="text-coffee-900/60 text-lg">More than just coffee. We host regular community events to bring people together in East London.</p>
          </div>
          <button className="text-coffee-900 font-bold text-[10px] uppercase tracking-[0.3em] flex items-center gap-3 group">
            All Events <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="flex overflow-x-auto pb-12 gap-6 snap-x snap-mandatory scrollbar-hide -mx-6 px-6">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="min-w-[85vw] md:min-w-[400px] snap-center bg-coffee-50 rounded-[2.5rem] overflow-hidden group border border-border-beige flex flex-col"
            >
              <div className="relative h-64">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 shadow-sm">
                  <event.icon className="w-4 h-4 text-accent-sand" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-coffee-900">Event</span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <div className="mb-8">
                  <p className="text-accent-sand font-bold text-[10px] uppercase tracking-[0.2em] mb-2">{event.date}</p>
                  <h3 className="text-2xl font-serif text-coffee-900 leading-tight">{event.title}</h3>
                </div>

                <div className="mt-auto flex items-center justify-between gap-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="w-8 h-8 rounded-full border-2 border-coffee-50 bg-coffee-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/150?u=${event.title}${n}`} alt="User" />
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-coffee-50 bg-coffee-700 flex items-center justify-center text-[10px] font-bold text-white">
                      +12
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleReserve(event.title)}
                    className="px-8 py-3 bg-coffee-900 text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-accent-sand hover:text-coffee-900 transition-all shadow-lg shadow-coffee-900/10"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
