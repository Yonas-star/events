'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image'; // If using Next.js

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            {/* Using Next.js Image component (recommended) */}
            <div className="relative w-40 h-12"> {/* Adjust size as needed */}
              {/* Option 1: For Next.js with Image component */}
              {/* <Image
                src="/Automate.png"
                alt="Automate Tech Solution Logo"
                fill
                className="object-contain"
                priority
              /> */}
              
              {/* Option 2: Standard img tag for React/Next.js */}
              <img
                src="/Automate.png"
                alt="Automate Tech Solution Logo"
                className="h-24 w-24 w-auto object-contain"
              />
            </div>
            
            {/* Optional: Add text alongside if needed */}
            {/* <div>
              <p className="text-xs text-gray-500">ETHIOPIA</p>
            </div> */}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-gray-600 hover:text-blue-600 font-medium">
              Home
            </a>
            <a href="#event" className="text-gray-600 hover:text-blue-600 font-medium">
              Tech Event
            </a>
            <a href="#about" className="text-gray-600 hover:text-blue-600 font-medium">
              About Automate
            </a>
            <a href="#services" className="text-gray-600 hover:text-blue-600 font-medium">
              Our Services
            </a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium">
              Contact
            </a>
            <a 
              href="https://t.me/eventinaddis?livestream" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Join Live Event
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pt-4">
            <div className="flex flex-col space-y-3 border-t mt-3 pt-4">
              <a 
                href="#home" 
                className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>
              <a 
                href="#event" 
                className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Tech Event
              </a>
              <a 
                href="#about" 
                className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50"
                onClick={() => setIsMenuOpen(false)}
              >
                About Automate
              </a>
              <a 
                href="#services" 
                className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Services
              </a>
              <a 
                href="#contact" 
                className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <a 
                href="https://t.me/eventinaddis?livestream"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-center font-medium hover:opacity-90 transition-opacity"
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