import { Zap, Target, Eye, Heart, Rocket, Code, Smartphone, Brain, RefreshCw, ShoppingCart, Wrench, CheckCircle } from 'lucide-react';

const services = [
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Business Automation",
    description: "Automating repetitive and manual tasks, workflow optimization, digital dashboards & reporting tools",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: <Code className="w-6 h-6" />,
    title: "Custom Software Development",
    description: "Tailor-made business systems, web applications, desktop automation tools",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile Application Development",
    description: "Android and iOS apps, e-commerce, service and community apps with backend integration",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: "AI & Intelligent Solutions",
    description: "Machine learning-based automation, chatbots, data-driven decision support systems",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: <RefreshCw className="w-6 h-6" />,
    title: "Digital Transformation Services",
    description: "Strategy and adoption support, system integration & modernization, tech consulting",
    color: "from-indigo-500 to-blue-500"
  },
  {
    icon: <ShoppingCart className="w-6 h-6" />,
    title: "E-commerce & Online Platforms",
    description: "Online marketplace development, payment integration, vendor management tools",
    color: "from-yellow-500 to-amber-500"
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "IT Support & Maintenance",
    description: "Troubleshooting & technical support, system security and updates, service agreements",
    color: "from-teal-500 to-cyan-500"
  }
];

const coreValues = [
  {
    icon: "🚀",
    title: "Innovation First",
    description: "We challenge the ordinary and create solutions that shape the future."
  },
  {
    icon: "💼",
    title: "Client Success",
    description: "Your business growth is our greatest measure of success."
  },
  {
    icon: "🤝",
    title: "Integrity & Trust",
    description: "We do what is right, transparent, and dependable."
  },
  {
    icon: "⭐",
    title: "Quality & Excellence",
    description: "We deliver reliable, secure, high-performing solutions, every time."
  },
  {
    icon: "📚",
    title: "Continuous Learning",
    description: "Technology evolves fast — and so do we."
  }
];

export default function AboutAutomate() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Tagline Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            {/* Logo Image */}
            <div className="flex justify-center mb-6">
              <img
                src="/Automate.png"
                alt="Automate Tech Solution Logo"
                className="h-48 w-auto object-contain"
              />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Automate<span className="text-blue-600">Tech</span> Solution
            </h1>
            <p className="text-2xl text-gray-600 italic">
              "Automating today, empowering tomorrow."
            </p>
          </div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Based in Addis Ababa • Empowering Ethiopian businesses through innovation
          </p>
        </div>

        {/* About Us Section */}
        <div className="mb-20">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
              <span className="text-2xl">🌍</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800">About Us</h2>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  <span className="font-semibold text-blue-600">Automate Tech Solution Ethiopia</span> is a modern technology company based in Addis Ababa focused on helping businesses unlock efficiency, reduce costs, and drive growth through automation and digital innovation.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  We design smart, scalable systems — from custom software and mobile apps to AI-driven automation — that enable organizations to streamline operations, eliminate manual workload, and transform the way they work.
                </p>
              </div>
              <div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  With a passionate team and a problem-solving mindset, we deliver technology that is practical, reliable, and built for the needs of Ethiopian and global businesses.
                </p>
                <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                  <p className="text-gray-700 font-medium">
                    🎯 <span className="font-bold">Current Focus:</span> Helping businesses bridge the gap between traditional operations and modern technology solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Mission</h3>
            </div>
            <p className="text-lg text-blue-100 leading-relaxed">
              To empower organizations of all sizes with intelligent digital solutions that automate processes, enhance productivity, and unlock long-term business value.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-8 text-white">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Vision</h3>
            </div>
            <p className="text-lg text-purple-100 leading-relaxed">
              To become Ethiopia's leading automation and digital transformation partner — inspiring businesses to innovate, grow, and compete confidently in a technology-driven world.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="flex items-center mb-10">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
              <Heart className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">Core Values</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="text-3xl mb-4">{value.icon}</div>
                <h4 className="text-lg font-bold text-gray-800 mb-3">{value.title}</h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
              <span className="text-white font-medium">🧩 Our Services</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              End-to-End Technology Solutions
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive digital solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group border border-gray-100"
              >
                {/* Service Header */}
                <div className={`p-6 bg-gradient-to-r ${service.color} text-white`}>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      {service.icon}
                    </div>
                    <span className="text-sm font-semibold px-3 py-1 bg-white/20 rounded-full">
                      🔹
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mt-4">{service.title}</h3>
                </div>
                
                {/* Service Description */}
                <div className="p-6">
                  <p className="text-gray-600">{service.description}</p>
                  <div className="mt-4 flex items-center text-sm text-gray-500">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    <span>Available Now</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-10 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <img
                src="/Automate.png"
                alt="Automate Tech Solution Logo"
                className="h-16 w-auto object-contain opacity-90"
              />
            </div>
            <h3 className="text-3xl font-bold mb-6">Ready to Automate Your Business?</h3>
            <p className="text-white/90 text-lg mb-8">
              Let's transform your operations with smart technology solutions tailored for your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-colors"
              >
                Get a Free Consultation
              </a>
              <a
                href="#event"
                className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors"
              >
                Join Our Tech Event
              </a>
            </div>
            <p className="text-white/70 text-sm mt-6">
              👋 Based in Addis Ababa • Serving businesses across Ethiopia and beyond
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}