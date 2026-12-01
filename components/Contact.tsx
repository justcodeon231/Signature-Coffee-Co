'use client';

import { useState } from 'react';
import { Send, Phone, MessageSquare } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/lib/site-config';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      'Hi Signature Coffee Co,',
      '',
      `My name is ${formData.name}.`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      '',
      `Message: ${formData.message}`,
    ].join('\n');

    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="surface-stone py-24 scroll-mt-24 border-t border-coffee-700/10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto surface-espresso rounded-[2.5rem] p-8 sm:p-12 md:p-16 text-white overflow-hidden relative shadow-2xl border border-white/10">
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,1)_1px,transparent_0)] bg-[length:40px_40px]" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 relative z-10">
            <div>
              <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-3">
                Say Hello
              </p>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Get In Touch</h2>
              <p className="text-white/65 text-base md:text-lg mb-10 leading-relaxed">
                Have a question about our daily menu, takeaway orders, or booking our mobile coffee
                bar for your upcoming event? Reach out directly and we&apos;ll get right back to
                you.
              </p>

              <div className="space-y-4">
                <a
                  href={siteConfig.phoneHref}
                  className="w-full py-4 bg-white/10 hover:bg-white/20 transition-all rounded-2xl flex items-center justify-center gap-3 border border-white/10"
                >
                  <Phone className="w-5 h-5 text-accent-sand" />
                  <span className="font-bold uppercase tracking-widest text-xs sm:text-sm">
                    Call {siteConfig.phoneDisplay}
                  </span>
                </a>
                <a
                  href={siteConfig.socials.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-all rounded-2xl flex items-center justify-center gap-3 border border-[#25D366]/25 text-[#25D366]"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span className="font-bold uppercase tracking-widest text-xs sm:text-sm">
                    WhatsApp Chat
                  </span>
                </a>
              </div>
            </div>

            <form className="space-y-4" onSubmit={handleWhatsAppSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 ml-2">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent-sand transition-colors text-sm text-white placeholder:text-white/35"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 ml-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent-sand transition-colors text-sm text-white placeholder:text-white/35"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 ml-2">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="Your Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent-sand transition-colors text-sm text-white placeholder:text-white/35"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 ml-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="How can we help?"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent-sand transition-colors resize-none text-sm text-white placeholder:text-white/35"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-accent-sand text-coffee-900 rounded-xl font-bold uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl shadow-black/20 mt-2 cursor-pointer"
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
