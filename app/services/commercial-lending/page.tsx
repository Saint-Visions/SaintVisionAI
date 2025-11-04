import Link from 'next/link'
import { Building2, CheckCircle, ArrowRight, DollarSign, Clock, TrendingUp, Shield } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function CommercialLendingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <Building2 className="h-16 w-16 text-gold mx-auto" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Commercial</span>{' '}
              <span className="text-gradient-gold">Lending</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Flexible financing solutions for businesses of all sizes. From working capital to expansion loans, we provide fast, reliable funding to grow your business.
            </p>
          </div>

          {/* Loan Products Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {loanProducts.map((product, index) => (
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
                    <span className="text-gray-300">Interest Rate</span>
                    <span className="text-neon-green font-semibold">{product.rate}</span>
                  </div>
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Term Length</span>
                    <span className="text-neon-blue font-semibold">{product.term}</span>
                  </div>
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Approval Time</span>
                    <span className="text-gold font-semibold">{product.approval}</span>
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
                  Apply Now
                </Link>
              </div>
            ))}
          </div>

          {/* Why Choose Us Section */}
          <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-gold/30 rounded-2xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Why Choose <span className="text-gradient-gold">Saint Vision Group</span>
            </h2>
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

          {/* Requirements Section */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Qualification Requirements</h2>
              <ul className="space-y-3">
                {requirements.map((req, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Application Process</h2>
              <div className="space-y-4">
                {applicationSteps.map((step, i) => (
                  <div key={i} className="flex items-start">
                    <div className="bg-gold text-charcoal font-bold rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{step.title}</h4>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-gold to-gold-dark rounded-2xl p-12 text-center glow-gold">
            <h2 className="text-4xl font-bold text-charcoal mb-4">Ready to Fund Your Business?</h2>
            <p className="text-xl text-charcoal/80 mb-8">
              Get pre-approved in 24 hours with our AI-powered application process
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/dashboard"
                className="bg-charcoal hover:bg-charcoal-light text-gold px-10 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
              >
                Start Application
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

const loanProducts = [
  {
    title: "Business Term Loan",
    description: "Traditional business loan with fixed monthly payments and competitive rates for established businesses.",
    amount: "$50K - $5M",
    rate: "4.5% - 8.5%",
    term: "1-10 years",
    approval: "24-48 hours",
    icon: <Building2 className="h-8 w-8 text-gold" />,
    features: [
      "Fixed interest rates",
      "Predictable monthly payments",
      "Use for any business purpose",
      "No prepayment penalties",
      "Fast funding in 3-5 days"
    ]
  },
  {
    title: "Business Line of Credit",
    description: "Revolving credit line for flexible access to capital when you need it most.",
    amount: "$25K - $2M",
    rate: "5.5% - 10%",
    term: "6-36 months",
    approval: "24 hours",
    icon: <TrendingUp className="h-8 w-8 text-neon-green" />,
    features: [
      "Draw funds as needed",
      "Only pay interest on what you use",
      "Renewable credit line",
      "Perfect for seasonal businesses",
      "Same-day funding available"
    ]
  },
  {
    title: "SBA Loan",
    description: "Government-backed loans with favorable terms and lower down payments for qualified businesses.",
    amount: "$50K - $5M",
    rate: "6.5% - 9%",
    term: "10-25 years",
    approval: "2-4 weeks",
    icon: <Shield className="h-8 w-8 text-neon-blue" />,
    features: [
      "Low down payments (10%)",
      "Long repayment terms",
      "Competitive interest rates",
      "Use for real estate, equipment, or working capital",
      "Expert SBA application support"
    ]
  },
  {
    title: "Equipment Financing",
    description: "Finance new or used equipment with the equipment itself serving as collateral.",
    amount: "$10K - $1M",
    rate: "5% - 12%",
    term: "2-7 years",
    approval: "Same day",
    icon: <DollarSign className="h-8 w-8 text-gold" />,
    features: [
      "100% financing available",
      "Equipment serves as collateral",
      "Preserve working capital",
      "Tax advantages (Section 179)",
      "Quick approval process"
    ]
  },
  {
    title: "Working Capital Loan",
    description: "Short-term financing to cover day-to-day operational expenses and cash flow gaps.",
    amount: "$25K - $500K",
    rate: "6% - 15%",
    term: "3-18 months",
    approval: "Same day",
    icon: <Clock className="h-8 w-8 text-neon-green" />,
    features: [
      "Fast access to capital",
      "No collateral required",
      "Cover payroll, inventory, rent",
      "Flexible repayment options",
      "Funding in 24-48 hours"
    ]
  },
  {
    title: "Bridge Loan",
    description: "Short-term financing to bridge gaps between transactions or while securing permanent financing.",
    amount: "$100K - $10M",
    rate: "7% - 12%",
    term: "6-24 months",
    approval: "48 hours",
    icon: <TrendingUp className="h-8 w-8 text-neon-blue" />,
    features: [
      "Quick access to capital",
      "Close deals faster",
      "Interest-only payments available",
      "Flexible exit strategies",
      "Minimal documentation required"
    ]
  }
]

const benefits = [
  {
    icon: <Clock className="h-12 w-12 text-gold" />,
    title: "24-Hour Approval",
    description: "AI-powered underwriting gets you approved in 24 hours or less"
  },
  {
    icon: <Shield className="h-12 w-12 text-neon-blue" />,
    title: "Flexible Terms",
    description: "Customized repayment schedules to match your cash flow"
  },
  {
    icon: <DollarSign className="h-12 w-12 text-neon-green" />,
    title: "Competitive Rates",
    description: "Industry-leading rates starting at 4.5% APR"
  },
  {
    icon: <TrendingUp className="h-12 w-12 text-gold" />,
    title: "No Hidden Fees",
    description: "Transparent pricing with no origination or application fees"
  }
]

const requirements = [
  "Minimum 6 months in business",
  "Credit score of 600+ (varies by product)",
  "Annual revenue of $100K+ (most products)",
  "Valid business checking account",
  "Current business tax returns or financial statements",
  "Business license and incorporation documents"
]

const applicationSteps = [
  {
    title: "Submit Application",
    description: "Complete our simple online application in 10 minutes"
  },
  {
    title: "Instant Pre-Approval",
    description: "Get a decision within 24 hours via AI-powered underwriting"
  },
  {
    title: "Upload Documents",
    description: "Securely upload bank statements, tax returns, and ID"
  },
  {
    title: "Final Approval",
    description: "Our team reviews and finalizes your loan terms"
  },
  {
    title: "Receive Funds",
    description: "Funds deposited directly to your account in 3-5 days"
  }
]
