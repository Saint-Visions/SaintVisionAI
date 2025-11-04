import Link from 'next/link'
import { Cpu, CheckCircle, ArrowRight, Cloud, Lock, Zap, Bot } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <Cpu className="h-16 w-16 text-gold mx-auto" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Technology</span>{' '}
              <span className="text-gradient-gold">Solutions</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Cutting-edge AI-powered technology services to modernize, automate, and scale your business operations with enterprise-grade solutions.
            </p>
          </div>

          {/* Solutions Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-charcoal border border-gold/20 rounded-xl p-8 hover:border-gold transition">
                <div className="flex items-center mb-4">
                  {solution.icon}
                  <h3 className="text-2xl font-bold text-white ml-3">{solution.title}</h3>
                </div>
                <p className="text-gray-400 mb-6">{solution.description}</p>

                <ul className="space-y-2 mb-6">
                  {solution.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  href="/dashboard"
                  className="block text-center bg-gold hover:bg-gold-dark text-charcoal px-6 py-3 rounded-lg font-bold transition"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>

          {/* AI Solutions Highlight */}
          <div className="bg-gradient-to-r from-neon-blue/20 to-neon-green/20 border border-neon-blue/30 rounded-2xl p-12 mb-20 glow-neon">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-white mb-6">
                  Powered by <span className="text-neon-blue">PartnerTech.ai</span>
                </h2>
                <p className="text-gray-300 text-lg mb-6">
                  Our proprietary AI platform automates complex business processes, from lead generation to customer service, running 24/7 with human-level intelligence.
                </p>
                <ul className="space-y-4">
                  {aiFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <div className="bg-neon-blue/20 p-2 rounded mr-3">
                        <CheckCircle className="h-5 w-5 text-neon-blue" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{feature.title}</h4>
                        <p className="text-gray-400 text-sm">{feature.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-charcoal rounded-xl p-8 border border-gold/20">
                <h3 className="text-gold font-bold mb-4 text-2xl">AI Capabilities</h3>
                <div className="space-y-4">
                  {aiCapabilities.map((capability, i) => (
                    <div key={i} className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                      <span className="text-gray-300">{capability.name}</span>
                      <span className="text-neon-green font-semibold">{capability.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="bg-charcoal border border-gold/20 rounded-xl p-6 mb-4 inline-block">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-gold to-gold-dark rounded-2xl p-12 text-center glow-gold">
            <h2 className="text-4xl font-bold text-charcoal mb-4">Transform Your Business with AI</h2>
            <p className="text-xl text-charcoal/80 mb-8">
              Schedule a free consultation to discover how our technology solutions can drive growth
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/dashboard"
                className="bg-charcoal hover:bg-charcoal-light text-gold px-10 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <a 
                href="tel:+19499972097"
                className="bg-transparent border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-gold px-10 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
              >
                Call 949-997-2097
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

const solutions = [
  {
    title: "AI Process Automation",
    description: "Automate repetitive tasks and workflows with intelligent AI agents that learn and improve over time.",
    icon: <Bot className="h-8 w-8 text-gold" />,
    features: [
      "Lead qualification & scoring",
      "Automated customer outreach",
      "Document processing & analysis",
      "Intelligent data entry",
      "24/7 AI customer service"
    ]
  },
  {
    title: "Custom Software Development",
    description: "Tailor-made applications designed specifically for your business processes and requirements.",
    icon: <Cpu className="h-8 w-8 text-neon-green" />,
    features: [
      "Web and mobile applications",
      "CRM and ERP systems",
      "API integrations",
      "Database design & optimization",
      "Legacy system modernization"
    ]
  },
  {
    title: "Cloud Infrastructure",
    description: "Scalable, secure cloud solutions with automatic backups and 99.9% uptime guarantee.",
    icon: <Cloud className="h-8 w-8 text-neon-blue" />,
    features: [
      "Cloud migration services",
      "Auto-scaling infrastructure",
      "Disaster recovery",
      "Load balancing",
      "24/7 monitoring & support"
    ]
  },
  {
    title: "Cybersecurity",
    description: "Enterprise-grade security solutions to protect your data, systems, and customers.",
    icon: <Lock className="h-8 w-8 text-gold" />,
    features: [
      "Penetration testing",
      "Security audits & compliance",
      "Data encryption",
      "Firewall & intrusion detection",
      "Employee security training"
    ]
  }
]

const aiFeatures = [
  {
    title: "Intelligent Lead Scoring",
    description: "18+ signals analyzed in real-time to identify hot prospects"
  },
  {
    title: "Automated Outreach",
    description: "AI-powered calls, emails, and SMS with natural conversation"
  },
  {
    title: "Pipeline Management",
    description: "Automatic deal tracking and optimization recommendations"
  }
]

const aiCapabilities = [
  { name: "Uptime", value: "99.9%" },
  { name: "Response Time", value: "<1sec" },
  { name: "Languages Supported", value: "100+" },
  { name: "Leads Qualified/Day", value: "1000+" }
]

const benefits = [
  {
    icon: <Zap className="h-12 w-12 text-gold" />,
    title: "10x Faster",
    description: "Automate processes that used to take hours"
  },
  {
    icon: <Lock className="h-12 w-12 text-neon-blue" />,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance"
  },
  {
    icon: <Cloud className="h-12 w-12 text-neon-green" />,
    title: "Infinite Scale",
    description: "Infrastructure that grows with your business"
  },
  {
    icon: <Cpu className="h-12 w-12 text-gold" />,
    title: "AI-Powered",
    description: "Cutting-edge AI in every solution"
  }
]
