import { Zap, MessageCircle, Youtube, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Automate<span className="text-blue-400">Tech</span></h2>
                <p className="text-sm text-gray-400">Solution</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Building innovative tech solutions while bringing the community together through insightful events.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#event" className="text-gray-400 hover:text-white transition-colors">
                  Upcoming Event
                </a>
              </li>
              <li>
                <a href="#features" className="text-gray-400 hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Event Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Next Event</h3>
            <div className="space-y-2 text-gray-400">
              <p className="font-medium">Bridging Business & Technology</p>
              <p className="text-sm">Jan 13, 2026 • 9:00 PM</p>
              <p className="text-sm">Telegram Live</p>
              <a
                href="https://t.me/eventinaddis?livestream"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm mt-2"
              >
                <MessageCircle className="w-4 h-4 mr-1" />
                Join Live Session
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              📍 Based in Ethiopia, Serving Globally
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} Automate Tech Solution. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Main platform under construction • Join our events for updates
          </p>
        </div>
      </div>
    </footer>
  );
}