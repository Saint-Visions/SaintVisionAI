import Link from 'next/link'
import { CreditCard, CheckCircle, ArrowRight, Smartphone, ShoppingCart, Lock, Zap } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function MerchantServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <CreditCard className="h-16 w-16 text-gold mx-auto" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Merchant</span>{' '}
              <span className="text-gradient-gold">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Complete payment processing solutions with competitive rates, next-day funding, and 24/7 support for businesses of all sizes.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {services.map((service, index) => (
              <div key={index} className="bg-charcoal border border-gold/20 rounded-xl p-8 hover:border-gold transition">
                <div className="flex items-center mb-4">
                  {service.icon}
                  <h3 className="text-2xl font-bold text-white ml-3">{service.title}</h3>
                </div>
                <p className="text-gray-400 mb-6">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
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
                  Get Started
                </Link>
              </div>
            ))}
          </div>

          {/* Pricing Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Transparent Pricing</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {pricingTiers.map((tier, index) => (
                <div key={index} className={`rounded-xl p-8 ${tier.featured ? 'bg-gradient-to-b from-gold to-gold-dark glow-gold' : 'bg-charcoal border border-gold/20'}`}>
                  <h3 className={`text-2xl font-bold mb-2 ${tier.featured ? 'text-charcoal' : 'text-white'}`}>{tier.name}</h3>
                  <p className={`mb-6 ${tier.featured ? 'text-charcoal/80' : 'text-gray-400'}`}>{tier.description}</p>
                  <div className="mb-6">
                    <div className={`text-4xl font-bold ${tier.featured ? 'text-charcoal' : 'text-gold'}`}>
                      {tier.rate}
                    </div>
                    <div className={`text-sm ${tier.featured ? 'text-charcoal/70' : 'text-gray-500'}`}>per transaction</div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className={`h-5 w-5 mr-2 mt-0.5 flex-shrink-0 ${tier.featured ? 'text-charcoal' : 'text-neon-green'}`} />
                        <span className={`text-sm ${tier.featured ? 'text-charcoal' : 'text-gray-300'}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link 
                    href="/dashboard"
                    className={`block text-center px-6 py-3 rounded-lg font-bold transition ${
                      tier.featured 
                        ? 'bg-charcoal text-gold hover:bg-charcoal-light' 
                        : 'bg-gold text-charcoal hover:bg-gold-dark'
                    }`}
                  >
                    Choose Plan
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-gold/30 rounded-2xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Why Choose Our Merchant Services</h2>
            <div className="grid md:grid-cols-4 gap-8">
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
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-gold to-gold-dark rounded-2xl p-12 text-center glow-gold">
            <h2 className="text-4xl font-bold text-charcoal mb-4">Start Accepting Payments Today</h2>
            <p className="text-xl text-charcoal/80 mb-8">
              Get set up in minutes with our industry-leading payment solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/dashboard"
                className="bg-charcoal hover:bg-charcoal-light text-gold px-10 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
              >
                Apply Now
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

const services = [
  {
    title: "Credit Card Processing",
    description: "Accept all major credit and debit cards with industry-leading rates and next-day funding.",
    icon: <CreditCard className="h-8 w-8 text-gold" />,
    features: [
      "Visa, Mastercard, Amex, Discover",
      "Next-day funding available",
      "Interchange-plus pricing",
      "No long-term contracts",
      "Free virtual terminal"
    ]
  },
  {
    title: "Point of Sale Systems",
    description: "Modern POS solutions with inventory management, employee tracking, and analytics.",
    icon: <ShoppingCart className="h-8 w-8 text-neon-green" />,
    features: [
      "Cloud-based POS software",
      "Inventory management",
      "Employee time tracking",
      "Sales analytics & reporting",
      "Integrates with accounting software"
    ]
  },
  {
    title: "Mobile Payments",
    description: "Accept payments anywhere with our mobile card readers and smartphone apps.",
    icon: <Smartphone className="h-8 w-8 text-neon-blue" />,
    features: [
      "iOS and Android apps",
      "Bluetooth card readers",
      "Tap, chip, and swipe",
      "Digital receipt options",
      "Real-time sales notifications"
    ]
  },
  {
    title: "E-Commerce Solutions",
    description: "Secure online payment gateways for your website or mobile app.",
    icon: <Lock className="h-8 w-8 text-gold" />,
    features: [
      "Shopping cart integration",
      "Hosted payment pages",
      "Recurring billing",
      "Fraud protection tools",
      "PCI compliance included"
    ]
  }
]

const pricingTiers = [
  {
    name: "Starter",
    description: "Perfect for new businesses",
    rate: "2.9% + $0.30",
    features: [
      "All major cards accepted",
      "Virtual terminal",
      "Mobile card reader",
      "Next-day funding",
      "Email support",
      "Basic reporting"
    ],
    featured: false
  },
  {
    name: "Professional",
    description: "Most popular for growing businesses",
    rate: "2.6% + $0.25",
    features: [
      "Everything in Starter",
      "Advanced POS system",
      "Inventory management",
      "Same-day funding",
      "Phone & email support",
      "Advanced analytics",
      "Multi-location support"
    ],
    featured: true
  },
  {
    name: "Enterprise",
    description: "For high-volume businesses",
    rate: "Custom Pricing",
    features: [
      "Everything in Professional",
      "Dedicated account manager",
      "Custom integrations",
      "Wholesale rates",
      "24/7 priority support",
      "Chargeback protection",
      "White-label options"
    ],
    featured: false
  }
]

const benefits = [
  {
    icon: <Zap className="h-12 w-12 text-gold" />,
    title: "Fast Setup",
    description: "Get approved and start processing in 24 hours"
  },
  {
    icon: <Lock className="h-12 w-12 text-neon-blue" />,
    title: "Secure Payments",
    description: "PCI compliant with advanced fraud protection"
  },
  {
    icon: <DollarSign className="h-12 w-12 text-neon-green" />,
    title: "Transparent Pricing",
    description: "No hidden fees or surprise charges"
  },
  {
    icon: <CreditCard className="h-12 w-12 text-gold" />,
    title: "24/7 Support",
    description: "Round-the-clock technical assistance"
  }
]
