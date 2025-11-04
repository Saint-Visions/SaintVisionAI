import Link from 'next/link'
import { ArrowRight, Building2, TrendingUp, Landmark, Shield, Cpu, CreditCard, Target, Users, FileText, MessageSquare } from 'lucide-react'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-charcoal/80 backdrop-blur-lg border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gradient-gold">SAINT VISION GROUP</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/services" className="text-gray-300 hover:text-gold transition">Services</Link>
              <Link href="/leads" className="text-gray-300 hover:text-gold transition">PartnerTech.ai</Link>
              <Link href="/dashboard" className="text-gray-300 hover:text-gold transition">Dashboard</Link>
              <Link href="/portal" className="text-gray-300 hover:text-gold transition">Client Portal</Link>
            </div>
            <Link 
              href="/dashboard"
              className="bg-gold hover:bg-gold-dark text-charcoal px-6 py-2 rounded-lg font-semibold transition glow-gold"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <span className="text-neon-blue text-sm font-semibold tracking-wider uppercase">
              Fully Automated AI Brokerage
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">The Future of</span>
            <br />
            <span className="text-gradient-gold">Commercial Lending</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
            Powered by cutting-edge AI technology, we deliver seamless commercial lending, 
            real estate financing, and investment solutions with unmatched speed and precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/dashboard"
              className="bg-gold hover:bg-gold-dark text-charcoal px-8 py-4 rounded-lg font-bold text-lg transition glow-gold inline-flex items-center justify-center"
            >
              Access Dashboard
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              href="/leads"
              className="bg-transparent border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10 px-8 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
            >
              Explore PartnerTech.ai
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-charcoal-light/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-gray-400 text-lg">Comprehensive financial solutions for modern businesses</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link 
                key={index}
                href={`/services/${service.slug}`}
                className="bg-charcoal border border-gold/20 rounded-lg p-8 hover:border-gold transition group"
              >
                <div className="mb-4 text-gold group-hover:scale-110 transition">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                <span className="text-gold text-sm font-semibold inline-flex items-center">
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Technology Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-neon-blue/30 rounded-2xl p-12 glow-neon">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-white mb-6">
                  Powered by <span className="text-neon-blue">SaintSal™</span> AI
                </h2>
                <p className="text-gray-300 text-lg mb-6">
                  Our proprietary AI agent, backed by ElevenLabs and Claude AI, handles everything 
                  from lead generation to deal closure - completely autonomous and available 24/7.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="bg-neon-blue/20 p-2 rounded mr-3">
                      <Shield className="h-5 w-5 text-neon-blue" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Intelligent Lead Qualification</h4>
                      <p className="text-gray-400 text-sm">AI-powered prospect analysis and scoring</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-neon-blue/20 p-2 rounded mr-3">
                      <Cpu className="h-5 w-5 text-neon-blue" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Automated Pipeline Management</h4>
                      <p className="text-gray-400 text-sm">Real-time deal tracking and optimization</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-charcoal rounded-xl p-8 border border-gold/20">
                <h3 className="text-gold font-bold mb-4">24/7 AI Agent Support</h3>
                <p className="text-gray-300 mb-4">
                  Call us anytime at <span className="text-neon-green font-semibold">949-997-2097</span>
                </p>
                <p className="text-gray-400 text-sm">
                  Our AI agent is ready to assist with loan applications, investment inquiries, 
                  and business financing - instantly and intelligently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PartnerTech.ai Platform Access */}
      <section className="py-20 px-4 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              <span className="text-gradient-gold">PartnerTech.ai</span> Agent Platform
            </h2>
            <p className="text-gray-400 text-lg">
              Internal AI brokerage platform for agents - Deep intent scoring, automated outreach, and deal management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Link 
              href="/leads"
              className="bg-charcoal-light border border-neon-blue/30 rounded-xl p-6 hover:border-neon-blue transition group"
            >
              <Target className="h-10 w-10 text-neon-blue mb-4 group-hover:scale-110 transition" />
              <h3 className="text-white font-bold mb-2">Leads</h3>
              <p className="text-gray-400 text-sm">AI-powered intent scoring with 18+ signals for commercial lending prospects</p>
            </Link>

            <Link 
              href="/clients"
              className="bg-charcoal-light border border-gold/30 rounded-xl p-6 hover:border-gold transition group"
            >
              <Users className="h-10 w-10 text-gold mb-4 group-hover:scale-110 transition" />
              <h3 className="text-white font-bold mb-2">Clients</h3>
              <p className="text-gray-400 text-sm">Manage active clients, track applications, and monitor relationships</p>
            </Link>

            <Link 
              href="/deals"
              className="bg-charcoal-light border border-neon-green/30 rounded-xl p-6 hover:border-neon-green transition group"
            >
              <TrendingUp className="h-10 w-10 text-neon-green mb-4 group-hover:scale-110 transition" />
              <h3 className="text-white font-bold mb-2">Deals</h3>
              <p className="text-gray-400 text-sm">Visual pipeline tracking from qualification to close with automated workflows</p>
            </Link>

            <Link 
              href="/communications"
              className="bg-charcoal-light border border-gold/30 rounded-xl p-6 hover:border-gold transition group"
            >
              <MessageSquare className="h-10 w-10 text-gold mb-4 group-hover:scale-110 transition" />
              <h3 className="text-white font-bold mb-2">Communications</h3>
              <p className="text-gray-400 text-sm">Complete interaction history across calls, emails, SMS, and AI agents</p>
            </Link>
          </div>

          <div className="text-center">
            <Link 
              href="/dashboard"
              className="bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-charcoal px-10 py-4 rounded-lg font-bold text-lg transition glow-gold inline-flex items-center justify-center"
            >
              Access Agent Dashboard
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <p className="text-gray-500 text-sm mt-4">Internal use only - Not for public distribution</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

const services = [
  {
    title: "Commercial Lending",
    description: "Business loans, lines of credit, and working capital solutions tailored to your needs.",
    icon: <Building2 className="h-10 w-10" />,
    slug: "commercial-lending"
  },
  {
    title: "Real Estate Financing",
    description: "Commercial property loans and development financing for ambitious projects.",
    icon: <Landmark className="h-10 w-10" />,
    slug: "real-estate"
  },
  {
    title: "Investment Solutions",
    description: "High-yield investment opportunities with 9-12% fixed returns.",
    icon: <TrendingUp className="h-10 w-10" />,
    slug: "investments"
  },
  {
    title: "Merchant Services",
    description: "Complete payment processing solutions for businesses of all sizes.",
    icon: <CreditCard className="h-10 w-10" />,
    slug: "merchant-services"
  },
  {
    title: "Payroll Services",
    description: "Streamlined payroll management and compliance solutions.",
    icon: <Shield className="h-10 w-10" />,
    slug: "payroll"
  },
  {
    title: "Technology Solutions",
    description: "Cutting-edge tech services to modernize and scale your business.",
    icon: <Cpu className="h-10 w-10" />,
    slug: "technology"
  },
]
