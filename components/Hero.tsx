export default function Hero() {
  return (
    <section id="home" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#74ab96]/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img
              src="/Automate.png"
              alt="Automate Tech Solution Logo"
              className="h-48 w-24 object-contain"
            />
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-[#1d3132] mb-6">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-[#1d3132] to-[#74ab96] bg-clip-text text-transparent">
              Automate Tech Solution
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-[#1d3132]/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            We specialize in delivering innovative IT solutions and automation technologies to help businesses streamline operations, enhance efficiency, and unlock growth potential. From software development to cutting-edge automation tools, we are your trusted partner in simplifying the future.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="text-3xl font-bold text-[#1d3132]">50+</div>
              <div className="text-[#1d3132]/70 mt-2">Automation Projects</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="text-3xl font-bold text-[#1d3132]">100+</div>
              <div className="text-[#1d3132]/70 mt-2">Happy Clients</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="text-3xl font-bold text-[#1d3132]">24+</div>
              <div className="text-[#1d3132]/70 mt-2">Tech Events</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="text-3xl font-bold text-[#1d3132]">5K+</div>
              <div className="text-[#1d3132]/70 mt-2">Community Members</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#about"
              className="px-8 py-3 bg-gradient-to-r from-[#1d3132] to-[#2d4a4b] text-white font-bold rounded-full hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl"
            >
              Learn About Automate
            </a>
            <a
              href="#event"
              className="px-8 py-3 bg-white text-[#1d3132] border-2 border-[#1d3132] font-bold rounded-full hover:bg-[#1d3132]/5 transition-colors shadow-lg hover:shadow-xl"
            >
              Join Next Event
            </a>
          </div>

          {/* Event Highlight */}
          <div className="mt-12 p-6 bg-gradient-to-r from-[#1d3132]/10 to-[#74ab96]/10 rounded-2xl backdrop-blur-sm border border-white/30">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-left mb-4 md:mb-0">
                <p className="text-[#1d3132] font-bold mb-1">🎤 Next Tech Event:</p>
                <p className="text-[#1d3132]/80">"Bridging Business & Technology" with Abigiya Fikremariam</p>
              </div>
              <a
                href="https://t.me/eventinaddis?livestream"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-[#74ab96] text-white rounded-full hover:bg-[#5d8f7a] transition-colors font-medium"
              >
                Join Live on Telegram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}