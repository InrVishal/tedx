"use client";

import React from "react";
import { motion } from "framer-motion";
import { Twitter, Linkedin, Youtube, Instagram, ArrowRight, Heart } from "lucide-react";

const REGISTRATION_LINK = "https://example.com/register"; // TODO: Replace with actual payment/registration link

export const Footer = () => {
  return (
    <footer className="relative py-16 sm:py-24 md:py-32 bg-zinc-950 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 md:gap-24">
        {/* Left Side: Brand */}
        <div className="flex flex-col items-start space-y-8 sm:space-y-12">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-ted-red rounded-full flex items-center justify-center font-black text-xl sm:text-2xl tracking-tighter">TEDx</div>
            <span className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tighter leading-none">VNRVJIET <br /><span className="text-ted-red">2026</span></span>
          </div>
          <p className="text-lg sm:text-xl md:text-2xl text-white/50 leading-relaxed font-medium max-w-lg italic">
            &quot;Ideas worth spreading, forces worth discovering, futures worth building.&quot;
          </p>
          <div className="flex space-x-4 sm:space-x-6">
            {[Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, y: -5 }}
                className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-ted-red hover:text-white transition-all text-white/50"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right Side: Newsletter */}
        <div className="glass p-8 sm:p-12 md:p-16 rounded-2xl sm:rounded-[3rem] border border-white/10 relative overflow-hidden group shadow-2xl bg-gradient-to-br from-white/10 to-transparent">
          <div className="absolute top-0 right-0 p-6 sm:p-12 text-ted-red/10 font-black text-6xl sm:text-9xl leading-none">JOIN</div>
          <div className="relative z-10 flex flex-col space-y-6 sm:space-y-10">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">The Numina <br /><span className="text-ted-red">Pulse</span></h3>
            <p className="text-base sm:text-lg text-white/60 leading-relaxed font-medium max-w-md">
              Get exclusive access to speaker announcements, early-bird registration, and behind-the-scenes insights.
            </p>
            {/* Mobile: stacked layout. Desktop: inline input + button */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 w-full">
              <div className="relative w-full group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full h-14 sm:h-20 px-6 sm:px-10 rounded-full bg-black/50 border border-white/10 focus:border-ted-red/50 outline-none text-white text-base sm:text-lg font-bold transition-all sm:pr-40"
                />
                <button className="hidden sm:flex absolute right-3 top-3 bottom-3 px-6 sm:px-10 bg-ted-red rounded-full text-white font-black text-xs tracking-widest uppercase items-center space-x-2 sm:space-x-3 hover:bg-red-700 transition-colors">
                  <span>JOIN</span>
                  <ArrowRight size={16} />
                </button>
              </div>
              <button className="sm:hidden w-full py-3 bg-ted-red rounded-full text-white font-black text-sm tracking-widest uppercase flex items-center justify-center space-x-2 hover:bg-red-700 transition-colors">
                <span>JOIN</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 sm:mt-24 md:mt-32 pt-8 sm:pt-12 border-t border-white/5 container mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center space-y-6 sm:space-y-8 md:space-y-0">
        <div className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-8 text-[10px] sm:text-xs font-bold tracking-widest text-white/30 uppercase">
          <a href="#" className="hover:text-ted-red transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-ted-red transition-colors">Code of Conduct</a>
          <a href="#" className="hover:text-ted-red transition-colors">Press Kit</a>
        </div>
        <div className="flex flex-col items-center md:items-end space-y-2">
          <p className="text-[9px] sm:text-[10px] font-black text-white/20 uppercase tracking-[0.3em] sm:tracking-[0.4em] text-center md:text-right">
            This independent TEDx event is operated under license from TED.
          </p>
          <p className="flex items-center space-x-2 text-[10px] sm:text-xs font-bold text-white/40 uppercase tracking-widest">
            <span>Made with</span>
            <Heart size={12} className="text-ted-red animate-pulse fill-ted-red" />
            <span>for the global community</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
