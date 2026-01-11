import { Zap, Users, Rocket, Target, Shield, Globe } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Automated Solutions',
    description: 'Streamline your business processes with intelligent automation tools.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Expert Community',
    description: 'Join 5000+ tech professionals and industry experts.',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: 'Fast Implementation',
    description: 'Quick deployment and seamless integration with existing systems.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: 'Precision Focus',
    description: 'Targeted solutions for specific business challenges.',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with 99.9% uptime guarantee.',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Global Reach',
    description: 'Serving clients across multiple countries and industries.',
    color: 'from-teal-500 to-teal-600'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            What We're Building
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            While our main platform is under construction, here's a glimpse of what's coming
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-6`}>
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Coming Soon Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full mb-6">
              <span className="font-medium">🚧 Under Construction</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">
              Our Main Platform is Coming Soon!
            </h3>
            <p className="text-white/90 mb-6">
              We're working hard to build an innovative tech solution platform. 
              Join our events to get exclusive early access and updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="px-6 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-colors"
              >
                Get Early Access
              </a>
              <a
                href="#event"
                className="px-6 py-3 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors"
              >
                Join Community Events
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}