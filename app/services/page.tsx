import Link from 'next/link'
import { Building2, Landmark, TrendingUp, CreditCard, Shield, Cpu, CheckCircle, ArrowRight } from 'lucide-react'

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-charcoal/80 backdrop-blur-lg border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="text-2xl font-bold text-gradient-gold">
              SAINT VISION GROUP
            </Link>
            <div className="flex space-x-6">
              <Link href="/" className="text-gray-300 hover:text-gold transition">Home</Link>
              <Link href="/dashboard" className="text-gray-300 hover:text-gold transition">Dashboard</Link>
              <Link href="/leads" className="text-gray-300 hover:text-gold transition">PartnerTech.ai</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Comprehensive</span><br />
            <span className="text-gradient-gold">Financial Solutions</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From commercial lending to cutting-edge technology services, we provide everything your business needs to thrive.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((service, index) => (
            <ServiceSection key={index} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-charcoal-light to-charcoal border border-gold/30 rounded-2xl p-12 text-center glow-gold">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact our AI-powered team 24/7 or schedule a consultation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+19499972097"
              className="bg-gold hover:bg-gold-dark text-charcoal px-8 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
            >
              Call 949-997-2097
            </a>
            <Link 
              href="/dashboard"
              className="bg-transparent border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10 px-8 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
            >
              Access Dashboard
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function ServiceSection({ service, index }: { service: any; index: number }) {
  const isEven = index % 2 === 0
  
  return (
    <div className={`grid md:grid-cols-2 gap-12 items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}>
      <div className={isEven ? '' : 'md:order-2'}>
        <div className="text-gold mb-4">{service.icon}</div>
        <h2 className="text-4xl font-bold text-white mb-4">{service.title}</h2>
        <p className="text-lg text-gray-300 mb-6">{service.description}</p>
        
        <ul className="space-y-3 mb-8">
          {service.features.map((feature: string, i: number) => (
            <li key={i} className="flex items-start">
              <CheckCircle className="h-5 w-5 text-neon-green mr-3 mt-1 flex-shrink-0" />
              <span className="text-gray-300">{feature}</span>
            </li>
          ))}
        </ul>

        <Link 
          href={`/services/${service.slug}`}
          className="inline-flex items-center text-gold hover:text-gold-light font-semibold"
        >
          Learn More <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>

      <div className={`bg-charcoal border border-gold/20 rounded-xl p-8 ${isEven ? '' : 'md:order-1'}`}>
        <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
        <div className="space-y-4">
          {service.benefits.map((benefit: any, i: number) => (
            <div key={i} className="bg-charcoal-light rounded-lg p-4">
              <h4 className="text-lg font-semibold text-gold mb-2">{benefit.title}</h4>
              <p className="text-gray-400 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const services = [
  {
    title: "Commercial Lending",
    slug: "commercial-lending",
    description: "Flexible financing solutions for businesses of all sizes. From working capital to expansion loans, we have you covered.",
    icon: <Building2 className="h-12 w-12" />,
    features: [
      "Business loans from $50K to $50M+",
      "Lines of credit with flexible terms",
      "Working capital for day-to-day operations",
      "Fast approval process (24-48 hours)",
      "Competitive rates starting at 4.5%"
    ],
    benefits: [
      { title: "Quick Funding", description: "Access capital in as little as 3-5 business days" },
      { title: "Flexible Terms", description: "Customized repayment schedules to match your cash flow" },
      { title: "No Collateral", description: "Unsecured options available for qualified businesses" }
    ]
  },
  {
    title: "Real Estate Financing",
    slug: "real-estate",
    description: "Commercial property loans and development financing for ambitious real estate projects.",
    icon: <Landmark className="h-12 w-12" />,
    features: [
      "Commercial property acquisition loans",
      "Construction and development financing",
      "Bridge loans for quick closings",
      "Multi-family property financing",
      "Fix-and-flip funding"
    ],
    benefits: [
      { title: "Up to 90% LTV", description: "Maximize leverage on your real estate investments" },
      { title: "Non-Recourse Options", description: "Protect personal assets with non-recourse loans" },
      { title: "Fast Closings", description: "Close deals quickly with streamlined approval" }
    ]
  },
  {
    title: "Investment Solutions",
    slug: "investments",
    description: "High-yield investment opportunities with institutional-grade strategies and consistent returns.",
    icon: <TrendingUp className="h-12 w-12" />,
    features: [
      "9-12% fixed annual returns",
      "Diversified lending syndicate fund",
      "Real estate investment fund",
      "Private equity opportunities",
      "Quarterly distributions"
    ],
    benefits: [
      { title: "Consistent Returns", description: "Predictable income with monthly or quarterly payouts" },
      { title: "Diversification", description: "Spread risk across multiple asset classes" },
      { title: "Professional Management", description: "Expert portfolio management and oversight" }
    ]
  },
  {
    title: "Merchant Services",
    slug: "merchant-services",
    description: "Complete payment processing solutions with competitive rates and advanced technology.",
    icon: <CreditCard className="h-12 w-12" />,
    features: [
      "Credit card processing",
      "Point-of-sale systems",
      "Mobile payment solutions",
      "E-commerce integration",
      "Next-day funding available"
    ],
    benefits: [
      { title: "Low Rates", description: "Industry-leading processing rates and transparent pricing" },
      { title: "24/7 Support", description: "Round-the-clock technical support and assistance" },
      { title: "Fraud Protection", description: "Advanced security and chargeback prevention" }
    ]
  },
  {
    title: "Payroll Services",
    slug: "payroll",
    description: "Streamlined payroll management and compliance solutions for businesses of all sizes.",
    icon: <Shield className="h-12 w-12" />,
    features: [
      "Automated payroll processing",
      "Tax filing and compliance",
      "Direct deposit",
      "Employee self-service portal",
      "Time and attendance tracking"
    ],
    benefits: [
      { title: "Time Savings", description: "Automate payroll and reduce administrative burden" },
      { title: "Compliance", description: "Stay compliant with federal and state regulations" },
      { title: "Accuracy", description: "Eliminate errors with automated calculations" }
    ]
  },
  {
    title: "Technology Solutions",
    slug: "technology",
    description: "Cutting-edge tech services powered by AI to modernize and scale your business operations.",
    icon: <Cpu className="h-12 w-12" />,
    features: [
      "AI-powered automation",
      "Custom software development",
      "Cloud infrastructure",
      "Cybersecurity solutions",
      "Digital transformation consulting"
    ],
    benefits: [
      { title: "Automation", description: "Reduce costs with intelligent process automation" },
      { title: "Scalability", description: "Infrastructure that grows with your business" },
      { title: "Innovation", description: "Stay ahead with cutting-edge technology" }
    ]
  }
]
