import { Zap, MessageCircle, Youtube, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1d3132] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <img
                src="/Automate.png"
                alt="Automate Tech Solution Logo"
                className="h-16 w-auto object-contain mr-4"
              />
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Automate<span className="text-[#74ab96]">Tech</span> Solution
                </h2>
                <p className="text-gray-300">Ethiopia</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm max-w-md">
              Building innovative tech solutions while bringing the community together through insightful events. 
              Empowering businesses through automation and digital transformation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-[#74ab96] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#event" className="text-gray-300 hover:text-[#74ab96] transition-colors">
                  Tech Event
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-[#74ab96] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-[#74ab96] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-[#74ab96] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://t.me/eventinaddis?livestream"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#74ab96] rounded-full flex items-center justify-center hover:bg-[#5d8f7a] transition-colors"
                aria-label="Telegram"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#74ab96] rounded-full flex items-center justify-center hover:bg-[#5d8f7a] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#74ab96] rounded-full flex items-center justify-center hover:bg-[#5d8f7a] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#74ab96] rounded-full flex items-center justify-center hover:bg-[#5d8f7a] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <div className="text-gray-300 text-sm">
              <p className="mb-1">📍 Addis Ababa, Ethiopia</p>
              <p className="mb-1">📧 info@automatetech.com</p>
              <p>📞 +251 900 000 000</p>
            </div>
          </div>
        </div>

        {/* Newsletter (Optional) */}
        <div className="mt-10 p-6 bg-[#2d4a4b] rounded-xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-bold text-white mb-2">Stay Updated</h3>
              <p className="text-gray-300 text-sm">Get notified about our latest events and services</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-l-lg w-full md:w-64 text-[#1d3132] focus:outline-none focus:ring-2 focus:ring-[#74ab96]"
              />
              <button className="px-6 py-2 bg-[#74ab96] text-white rounded-r-lg hover:bg-[#5d8f7a] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2d4a4b] mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © {currentYear} Automate Tech Solution Ethiopia. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Platform under development • Join our tech events for updates and networking
          </p>
          <div className="mt-4 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 mx-2">Privacy Policy</a>
            <span className="mx-2">•</span>
            <a href="#" className="hover:text-gray-300 mx-2">Terms of Service</a>
            <span className="mx-2">•</span>
            <a href="#" className="hover:text-gray-300 mx-2">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}