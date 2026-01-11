import { Rocket, Code, Smartphone, Brain, RefreshCw, ShoppingCart, Wrench, CheckCircle } from 'lucide-react';

const services = [
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Business Automation",
    description: "Automating repetitive tasks, workflow optimization, digital dashboards & reporting tools",
    features: ["Process Automation", "Workflow Optimization", "Real-time Dashboards"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Custom Software Development",
    description: "Tailor-made business systems, web applications, desktop automation tools",
    features: ["Custom ERP Systems", "Web Applications", "Desktop Tools"],
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Mobile App Development",
    description: "Android and iOS apps, e-commerce, service and community apps with backend integration",
    features: ["iOS & Android Apps", "Cross-platform", "Backend Integration"],
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: <Brain className="w-8 h-8" />,
    title: "AI & Intelligent Solutions",
    description: "Machine learning-based automation, chatbots, data-driven decision support systems",
    features: ["AI Automation", "Chatbots", "Predictive Analytics"],
    color: "from-orange-500 to-red-500"
  },
  {
    icon: <RefreshCw className="w-8 h-8" />,
    title: "Digital Transformation",
    description: "Strategy and adoption support, system integration & modernization, tech consulting",
    features: ["Digital Strategy", "System Integration", "Tech Consulting"],
    color: "from-indigo-500 to-blue-500"
  },
  {
    icon: <ShoppingCart className="w-8 h-8" />,
    title: "E-commerce Platforms",
    description: "Online marketplace development, payment integration, vendor management tools",
    features: ["E-commerce Sites", "Payment Gateways", "Inventory Management"],
    color: "from-yellow-500 to-amber-500"
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: "IT Support & Maintenance",
    description: "Troubleshooting & technical support, system security and updates, service agreements",
    features: ["24/7 Support", "Security Updates", "Maintenance Plans"],
    color: "from-teal-500 to-cyan-500"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4">
            <span className="text-white font-medium">🚀 Our Expertise</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Comprehensive Digital Solutions
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            We provide end-to-end technology services tailored for Ethiopian businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow group"
            >
              {/* Service Header */}
              <div className={`p-6 bg-gradient-to-r ${service.color} text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                    {service.icon}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-white/20 rounded-full">
                    Service {index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold">{service.title}</h3>
              </div>
              
              {/* Service Body */}
              <div className="p-6">
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="space-y-3 mb-6">
                  <h4 className="font-semibold text-gray-800">Key Features:</h4>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="pt-4 border-t">
                  <button className="w-full py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                    Learn More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-gray-600 mb-6">
              We specialize in creating bespoke automation solutions for Ethiopian businesses.
              Tell us about your project.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
            >
              Get Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}