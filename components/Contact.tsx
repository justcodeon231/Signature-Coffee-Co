'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Phone, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Signature Coffee Co,\n\nMy name is ${formData.name}.\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage: ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/27662144637?text=${encodedText}`, '_blank');
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-coffee-900 rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
          {/* Decorative Pattern */}
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,1)_1px,transparent_0)] bg-[length:40px_40px]" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">Get In Touch</h2>
              <p className="text-white/60 text-lg mb-12">
                Have a question about our menu, events, or private bookings? Send us a message and we&apos;ll get back to you as soon as possible.
              </p>
              
              <div className="space-y-6">
                <a 
                  href="tel:+27662144637"
                  className="w-full py-4 bg-white/10 hover:bg-white/20 transition-all rounded-2xl flex items-center justify-center gap-3 border border-white/10"
                >
                  <Phone className="w-5 h-5 text-coffee-100" />
                  <span className="font-bold uppercase tracking-widest text-sm">Call Us Directly</span>
                </a>
                <a 
                  href="https://wa.me/27662144637"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-all rounded-2xl flex items-center justify-center gap-3 border border-[#25D366]/20 text-[#25D366]"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span className="font-bold uppercase tracking-widest text-sm">WhatsApp Chat</span>
                </a>
              </div>
            </div>

            <form className="space-y-4" onSubmit={handleWhatsAppSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-accent-sand transition-colors text-sm" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Email</label>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-accent-sand transition-colors text-sm" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Phone</label>
                <input 
                  type="tel" 
                  placeholder="Your Phone" 
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-accent-sand transition-colors text-sm" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 ml-2">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="How can we help?" 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-accent-sand transition-colors resize-none text-sm" 
                />
              </div>
              <button 
                type="submit"
                className="w-full py-5 bg-accent-sand text-coffee-900 rounded font-bold uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl shadow-black/20 mt-4"
              >
                Send via WhatsApp <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
