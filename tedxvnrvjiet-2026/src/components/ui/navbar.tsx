"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteData } from "@/data/site-data";

import { RegisterModal } from "./register-modal";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Speakers", href: "#speakers" },
    { name: "Experience", href: "#timeline" },
    { name: "Schedule", href: "#schedule" },
    { name: "Team", href: "#team" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "py-3 sm:py-4 glass border-b border-white/10" : "py-4 sm:py-8"}`}>
      <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-ted-red rounded-full flex items-center justify-center font-bold text-base sm:text-xl tracking-tighter">TEDx</div>
          <span className="font-bold text-base sm:text-xl tracking-tight">VNRVJIET <span className="text-ted-red">2026</span></span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 lg:space-x-12 items-center">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium tracking-widest uppercase text-white/70 hover:text-ted-red transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            onClick={() => setIsRegisterOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-ted-red text-white text-sm font-bold rounded-full hover:bg-red-700 transition-colors shadow-[0_0_20px_rgba(230,43,30,0.4)] inline-block text-center cursor-pointer"
          >
            REGISTER
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2 sm:p-3 -mr-2 flex items-center justify-center rounded-lg hover:bg-white/5 active:bg-white/10 transition-colors" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-3xl overflow-hidden border-b border-white/10"
          >
            <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col space-y-5 sm:space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl sm:text-2xl font-bold tracking-widest uppercase hover:text-ted-red transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsRegisterOpen(true);
                }}
                className="w-full py-3 sm:py-4 bg-ted-red text-white text-lg sm:text-xl font-bold rounded-xl shadow-[0_0_30px_rgba(230,43,30,0.3)] text-center block cursor-pointer"
              >
                REGISTER NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} />
    </nav>
  );
};
