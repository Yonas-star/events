export default function Hero() {
  return (
    <section id="home" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Updated Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-medium mb-6">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
            Powered by Automate Tech Solution
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to {' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
Automate Tech Solution            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
           We specialize in delivering innovative IT solutions and automation technologies to help businesses streamline operations, enhance efficiency, and unlock growth potential. From software development to cutting-edge automation tools, we are your trusted partner in simplifying the future.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-blue-600">50+</div>
              <div className="text-gray-600">Automation Projects</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-purple-600">100+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-green-600">24+</div>
              <div className="text-gray-600">Tech Events</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-orange-600">5K+</div>
              <div className="text-gray-600">Community Members</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#about"
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full hover:opacity-90 transition-opacity shadow-lg"
            >
              Learn About Automate
            </a>
            <a
              href="#event"
              className="px-8 py-3 bg-white text-blue-600 border border-blue-600 font-bold rounded-full hover:bg-blue-50 transition-colors"
            >
              Join Next Event
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}