import React from 'react';
import { Mail, Phone, Instagram, Twitter, Linkedin, Facebook, Send, Target, Zap, TrendingUp } from 'lucide-react';

export default function DigiMarkLanding() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-orange-500 selection:text-black">

      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-orange-500/10">
        <div className="text-3xl font-black tracking-tighter italic">
          DIGI<span className="text-orange-500">MARK</span>
        </div>
        <div className="hidden md:flex space-x-10 text-xs font-bold uppercase tracking-[0.2em]">
          <a href="#about" className="hover:text-orange-500 transition">Strategy</a>
          <a href="#quotes" className="hover:text-orange-500 transition">Philosophy</a>
          <a href="#contact" className="hover:text-orange-500 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4 block">
            The Future of Advertising
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
            DATA DRIVEN.<br />
            <span className="text-orange-500">RESULTS BORN.</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 text-lg mb-10 leading-relaxed">
            DigiMark specializes in transforming digital noise into a symphony of conversions. We don't just find an audience; we build a movement.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-black font-black py-4 px-10 rounded-sm transition-all transform hover:-translate-y-1">
              START YOUR JOURNEY
            </button>
          </div>
        </div>
      </section>

      {/* Services / Value Props */}
      <section id="about" className="py-20 bg-[#111111] px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="group p-8 border-l-2 border-orange-500 hover:bg-orange-500/5 transition">
            <Target className="text-orange-500 mb-6" size={40} />
            <h3 className="text-2xl font-bold mb-4">SEO Optimization</h3>
            <p className="text-gray-400">Stop wasting spend on "maybe." We find exactly who is looking for you.</p>
          </div>
          <div className="group p-8 border-l-2 border-orange-500 hover:bg-orange-500/5 transition">
            <TrendingUp className="text-orange-500 mb-6" size={40} />
            <h3 className="text-2xl font-bold mb-4">Social Media Marketing</h3>
            <p className="text-gray-400">"Marketing without data is like driving with your eyes closed." We keep them wide open.</p>
          </div>
          <div className="group p-8 border-l-2 border-orange-500 hover:bg-orange-500/5 transition">
            <Zap className="text-orange-500 mb-6" size={40} />
            <h3 className="text-2xl font-bold mb-4">Rapid Execution</h3>
            <p className="text-gray-400">In the digital world, speed is the ultimate currency. We move at the speed of culture.</p>
          </div>
        </div>
      </section>

      {/* Themed Quotes Section */}
      <section id="quotes" className="py-20 px-6 bg-white-500 text-orange">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-6 md:text-8 font-black leading-tight mb-6 uppercase">
              "Don't find customers for your products, find products for your customers."
            </h2>
            <p className="font-bold text-lg">— Seth Godin</p>
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="bg-[#0a0a0a] pt-20 pb-10 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 pb-16 border-b border-white/10">

            {/* Left Side: Brand & Socials */}
            <div>
              <div className="text-4xl font-black italic mb-8">
                DIGI<span className="text-orange-500">MARK</span>
              </div>
              <p className="text-gray-500 mb-8 max-w-sm">
                A full-service digital agency dedicated to growing your bottom line through creative storytelling and technical excellence.
              </p>
              <div className="flex space-x-6 text-orange-500">
                <a href="#" className="hover:text-white transition"><Instagram size={28} /></a>
                <a href="#" className="hover:text-white transition"><Twitter size={28} /></a>
                <a href="#" className="hover:text-white transition"><Linkedin size={28} /></a>
                <a href="#" className="hover:text-white transition"><Facebook size={28} /></a>
              </div>
            </div>

            {/* Right Side: Direct Contact */}
            <div className="bg-[#111111] p-10 rounded-lg">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                Start a Conversation <Send size={20} className="text-orange-500" />
              </h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 group cursor-pointer">
                  <div className="bg-orange-500 p-3 rounded-full text-black">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Email Us</p>
                    <a href="mailto:growth@digimark.com" className="text-xl font-medium hover:text-orange-500 transition">growth@digimark.com</a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group cursor-pointer">
                  <div className="bg-orange-500 p-3 rounded-full text-black">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Call Us</p>
                    <a href="tel:+1800DIGIMARK" className="text-xl font-medium hover:text-orange-500 transition">+1 (800) DIGI-MARK</a>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-10 text-center text-gray-700 text-xs font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} DigiMark Digital Agency. All Systems Go.
          </div>
        </div>
      </footer>
    </div>
  );
}