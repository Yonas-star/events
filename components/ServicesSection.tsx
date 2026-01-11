import { Rocket, Code, Smartphone, Brain, RefreshCw, ShoppingCart, Wrench, CheckCircle } from 'lucide-react';

const services = [
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Business Automation",
    description: "Automating repetitive tasks, workflow optimization, digital dashboards & reporting tools",
    features: ["Process Automation", "Workflow Optimization", "Real-time Dashboards"],
    color: "from-[#1d3132] to-[#2d4a4b]"
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Custom Software Development",
    description: "Tailor-made business systems, web applications, desktop automation tools",
    features: ["Custom ERP Systems", "Web Applications", "Desktop Tools"],
    color: "from-[#1d3132] to-[#2d4a4b]"
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Mobile App Development",
    description: "Android and iOS apps, e-commerce, service and community apps with backend integration",
    features: ["iOS & Android Apps", "Cross-platform", "Backend Integration"],
    color: "from-[#1d3132] to-[#2d4a4b]"
  },
  {
    icon: <Brain className="w-8 h-8" />,
    title: "AI & Intelligent Solutions",
    description: "Machine learning-based automation, chatbots, data-driven decision support systems",
    features: ["AI Automation", "Chatbots", "Predictive Analytics"],
    color: "from-[#1d3132] to-[#2d4a4b]"
  },
  {
    icon: <RefreshCw className="w-8 h-8" />,
    title: "Digital Transformation",
    description: "Strategy and adoption support, system integration & modernization, tech consulting",
    features: ["Digital Strategy", "System Integration", "Tech Consulting"],
    color: "from-[#1d3132] to-[#2d4a4b]"
  },
  {
    icon: <ShoppingCart className="w-8 h-8" />,
    title: "E-commerce Platforms",
    description: "Online marketplace development, payment integration, vendor management tools",
    features: ["E-commerce Sites", "Payment Gateways", "Inventory Management"],
    color: "from-[#1d3132] to-[#2d4a4b]"
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: "IT Support & Maintenance",
    description: "Troubleshooting & technical support, system security and updates, service agreements",
    features: ["24/7 Support", "Security Updates", "Maintenance Plans"],
    color: "from-[#1d3132] to-[#2d4a4b]"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-[#74ab96]/10 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-[#1d3132] rounded-full mb-4">
            <span className="text-white font-medium">🚀 Our Expertise</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1d3132] mb-4">
            Comprehensive Digital Solutions
          </h2>
          <p className="text-[#1d3132]/80 max-w-3xl mx-auto text-lg">
            We provide end-to-end technology services tailored for Ethiopian businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow group"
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
                <p className="text-[#1d3132]/80 mb-6">{service.description}</p>
                
                <div className="space-y-3 mb-6">
                  <h4 className="font-semibold text-[#1d3132]">Key Features:</h4>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-[#74ab96] mr-3 flex-shrink-0" />
                      <span className="text-[#1d3132]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-[#74ab96]/10 to-[#1d3132]/10 rounded-2xl p-8 max-w-3xl mx-auto border border-[#74ab96]/20">
            <h3 className="text-2xl font-bold text-[#1d3132] mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-[#1d3132]/80 mb-6">
              We specialize in creating bespoke automation solutions for Ethiopian businesses.
              Tell us about your project.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#1d3132] to-[#2d4a4b] text-white font-bold rounded-lg hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl"
            >
              Get Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}