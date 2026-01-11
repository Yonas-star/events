'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#74ab96]/90 backdrop-blur-sm border-b border-[#1d3132]/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src="/Automate.png"
                alt="Automate Tech Solution Logo"
                className="h-16 w-auto object-contain"
              />
            </div>
            
            {/* Optional: Add text alongside if needed */}
            <div className="hidden sm:block">
              <p className="text-xs text-[#1d3132]/60 font-medium">ETHIOPIA</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-[#1d3132] hover:text-[#74ab96] font-medium transition-colors">
              Home
            </a>
            <a href="#event" className="text-[#1d3132] hover:text-[#74ab96] font-medium transition-colors">
              Tech Event
            </a>
            <a href="#about" className="text-[#1d3132] hover:text-[#74ab96] font-medium transition-colors">
              About Automate
            </a>
            <a href="#services" className="text-[#1d3132] hover:text-[#74ab96] font-medium transition-colors">
              Our Services
            </a>
            <a href="#contact" className="text-[#1d3132] hover:text-[#74ab96] font-medium transition-colors">
              Contact
            </a>
            <a 
              href="https://t.me/eventinaddis?livestream" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gradient-to-r from-[#1d3132] to-[#2d4a4b] text-white rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg"
            >
              Join Live Event
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#1d3132]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pt-4">
            <div className="flex flex-col space-y-3 border-t border-[#1d3132]/20 mt-3 pt-4">
              <a 
                href="#home" 
                className="text-[#1d3132] hover:text-[#74ab96] px-3 py-2 rounded-lg hover:bg-[#74ab96]/10 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>
              <a 
                href="#event" 
                className="text-[#1d3132] hover:text-[#74ab96] px-3 py-2 rounded-lg hover:bg-[#74ab96]/10 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Tech Event
              </a>
              <a 
                href="#about" 
                className="text-[#1d3132] hover:text-[#74ab96] px-3 py-2 rounded-lg hover:bg-[#74ab96]/10 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About Automate
              </a>
              <a 
                href="#services" 
                className="text-[#1d3132] hover:text-[#74ab96] px-3 py-2 rounded-lg hover:bg-[#74ab96]/10 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Services
              </a>
              <a 
                href="#contact" 
                className="text-[#1d3132] hover:text-[#74ab96] px-3 py-2 rounded-lg hover:bg-[#74ab96]/10 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <a 
                href="https://t.me/eventinaddis?livestream"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gradient-to-r from-[#1d3132] to-[#2d4a4b] text-white rounded-lg text-center font-medium hover:opacity-90 transition-opacity mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Join Live Event
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}