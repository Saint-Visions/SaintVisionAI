import Link from 'next/link'
import { Landmark, CheckCircle, ArrowRight, Home, Building, Hammer, TrendingUp } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function RealEstatePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <Landmark className="h-16 w-16 text-gold mx-auto" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Real Estate</span>{' '}
              <span className="text-gradient-gold">Financing</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Commercial property loans and development financing for investors, developers, and business owners. Fast closings with up to 90% LTV.
            </p>
          </div>

          {/* Loan Products Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {realEstateProducts.map((product, index) => (
              <div key={index} className="bg-charcoal border border-gold/20 rounded-xl p-8 hover:border-gold transition">
                <div className="flex items-center mb-4">
                  {product.icon}
                  <h3 className="text-2xl font-bold text-white ml-3">{product.title}</h3>
                </div>
                <p className="text-gray-400 mb-6">{product.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Loan Amount</span>
                    <span className="text-gold font-semibold">{product.amount}</span>
                  </div>
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">LTV</span>
                    <span className="text-neon-green font-semibold">{product.ltv}</span>
                  </div>
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Interest Rate</span>
                    <span className="text-neon-blue font-semibold">{product.rate}</span>
                  </div>
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Term</span>
                    <span className="text-gold font-semibold">{product.term}</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, i) => (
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
                  Get Quote
                </Link>
              </div>
            ))}
          </div>

          {/* Property Types */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Property Types We Finance</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {propertyTypes.map((type, index) => (
                <div key={index} className="bg-charcoal-light border border-gold/20 rounded-xl p-6 hover:border-gold transition">
                  <h3 className="text-xl font-bold text-gold mb-3">{type.title}</h3>
                  <ul className="space-y-2">
                    {type.examples.map((example, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-gold to-gold-dark rounded-2xl p-12 text-center glow-gold">
            <h2 className="text-4xl font-bold text-charcoal mb-4">Ready to Finance Your Property?</h2>
            <p className="text-xl text-charcoal/80 mb-8">
              Fast approvals, competitive rates, and up to 90% LTV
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

const realEstateProducts = [
  {
    title: "Commercial Property Acquisition",
    description: "Finance the purchase of income-producing commercial properties with competitive rates and flexible terms.",
    amount: "$500K - $50M",
    ltv: "Up to 80%",
    rate: "5.5% - 8%",
    term: "5-30 years",
    icon: <Building className="h-8 w-8 text-gold" />,
    features: [
      "Non-recourse options available",
      "Interest-only periods available",
      "Fixed and variable rates",
      "Cash-out refinancing available",
      "No prepayment penalties (certain products)"
    ]
  },
  {
    title: "Multi-Family Financing",
    description: "Loans for apartment buildings, condos, and residential complexes with favorable terms.",
    amount: "$1M - $100M",
    ltv: "Up to 85%",
    rate: "4.5% - 7.5%",
    term: "5-30 years",
    icon: <Home className="h-8 w-8 text-neon-green" />,
    features: [
      "5+ unit properties",
      "Agency and non-agency options",
      "Fixed-rate long-term financing",
      "Competitive debt service coverage",
      "Experienced property management preferred"
    ]
  },
  {
    title: "Construction & Development",
    description: "Ground-up construction financing and development loans for commercial and residential projects.",
    amount: "$1M - $50M",
    ltv: "Up to 90%",
    rate: "6% - 10%",
    term: "12-36 months",
    icon: <Hammer className="h-8 w-8 text-neon-blue" />,
    features: [
      "Land acquisition + construction",
      "Draw schedule based on completion",
      "Convert to permanent financing",
      "Experienced developers preferred",
      "Bridge to construction financing"
    ]
  },
  {
    title: "Bridge Loans",
    description: "Short-term financing for quick property acquisitions or while securing permanent financing.",
    amount: "$250K - $25M",
    ltv: "Up to 75%",
    rate: "7% - 12%",
    term: "6-24 months",
    icon: <TrendingUp className="h-8 w-8 text-gold" />,
    features: [
      "Fast closings (7-14 days)",
      "Interest-only payments",
      "No personal guarantees on some loans",
      "Perfect for value-add properties",
      "Transition to permanent financing"
    ]
  },
  {
    title: "Fix & Flip Financing",
    description: "Short-term loans for investors buying, renovating, and quickly reselling properties.",
    amount: "$100K - $5M",
    ltv: "Up to 90% ARV",
    rate: "8% - 14%",
    term: "6-18 months",
    icon: <Hammer className="h-8 w-8 text-neon-green" />,
    features: [
      "Purchase + rehab costs covered",
      "Fast funding in 7-10 days",
      "Experienced and new investors",
      "Draw schedule for renovations",
      "Interest-only monthly payments"
    ]
  },
  {
    title: "Cash-Out Refinance",
    description: "Refinance existing properties and pull equity out for other investments or business needs.",
    amount: "$500K - $50M",
    ltv: "Up to 75%",
    rate: "5% - 8.5%",
    term: "5-30 years",
    icon: <TrendingUp className="h-8 w-8 text-neon-blue" />,
    features: [
      "Access built-up equity",
      "Lower existing interest rates",
      "Consolidate multiple properties",
      "Use cash for any purpose",
      "Improve cash flow with better terms"
    ]
  }
]

const propertyTypes = [
  {
    title: "Commercial",
    examples: [
      "Office buildings",
      "Retail centers",
      "Shopping malls",
      "Warehouses",
      "Industrial facilities",
      "Mixed-use developments"
    ]
  },
  {
    title: "Multi-Family",
    examples: [
      "Apartment complexes (5+ units)",
      "Condominiums",
      "Student housing",
      "Senior living facilities",
      "Affordable housing",
      "Townhome communities"
    ]
  },
  {
    title: "Specialty",
    examples: [
      "Hotels & motels",
      "Self-storage facilities",
      "Gas stations",
      "Car washes",
      "Medical offices",
      "Churches & religious buildings"
    ]
  }
]
