import Link from 'next/link'
import { TrendingUp, CheckCircle, ArrowRight, DollarSign, Shield, BarChart, PieChart } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function InvestmentsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <TrendingUp className="h-16 w-16 text-gold mx-auto" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Investment</span>{' '}
              <span className="text-gradient-gold">Solutions</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              High-yield investment opportunities with 9-12% fixed returns. Diversified funds backed by real assets and institutional-grade strategies.
            </p>
          </div>

          {/* Investment Products Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {investmentProducts.map((product, index) => (
              <div key={index} className="bg-charcoal border border-gold/20 rounded-xl p-8 hover:border-gold transition">
                <div className="flex items-center mb-4">
                  {product.icon}
                  <h3 className="text-2xl font-bold text-white ml-3">{product.title}</h3>
                </div>
                <p className="text-gray-400 mb-6">{product.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Annual Return</span>
                    <span className="text-neon-green font-semibold text-xl">{product.returns}</span>
                  </div>
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Minimum Investment</span>
                    <span className="text-gold font-semibold">{product.minimum}</span>
                  </div>
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Distribution</span>
                    <span className="text-neon-blue font-semibold">{product.distribution}</span>
                  </div>
                  <div className="flex justify-between items-center bg-charcoal-light rounded-lg p-3">
                    <span className="text-gray-300">Liquidity</span>
                    <span className="text-gold font-semibold">{product.liquidity}</span>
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
                  Invest Now
                </Link>
              </div>
            ))}
          </div>

          {/* Why Invest Section */}
          <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-gold/30 rounded-2xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Why Invest With Us</h2>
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

          {/* Performance Section */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Historical Performance</h2>
              <div className="space-y-4">
                {performance.map((item, i) => (
                  <div key={i} className="bg-charcoal-light rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">{item.year}</span>
                      <span className="text-neon-green font-bold text-xl">{item.return}</span>
                    </div>
                    <div className="w-full bg-charcoal rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-gold to-neon-green h-2 rounded-full"
                        style={{ width: item.percentage }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-gray-500 text-sm mt-4">Past performance does not guarantee future results.</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">How It Works</h2>
              <div className="space-y-4">
                {steps.map((step, i) => (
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
            <h2 className="text-4xl font-bold text-charcoal mb-4">Start Earning 9-12% Returns Today</h2>
            <p className="text-xl text-charcoal/80 mb-8">
              Join thousands of investors growing their wealth with our proven strategies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/dashboard"
                className="bg-charcoal hover:bg-charcoal-light text-gold px-10 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
              >
                Open Account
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

const investmentProducts = [
  {
    title: "Commercial Lending Fund",
    description: "Diversified portfolio of secured commercial loans with consistent monthly distributions.",
    returns: "10-12%",
    minimum: "$25,000",
    distribution: "Monthly",
    liquidity: "Quarterly",
    icon: <BarChart className="h-8 w-8 text-gold" />,
    features: [
      "Backed by commercial real estate",
      "Monthly cash distributions",
      "Institutional-grade underwriting",
      "Low correlation to stock market",
      "Professional fund management"
    ]
  },
  {
    title: "Real Estate Income Fund",
    description: "Income-producing commercial properties across multiple asset classes and markets.",
    returns: "9-11%",
    minimum: "$50,000",
    distribution: "Quarterly",
    liquidity: "Annual",
    icon: <PieChart className="h-8 w-8 text-neon-green" />,
    features: [
      "Diversified property portfolio",
      "Quarterly distributions",
      "Professional property management",
      "Tax-advantaged income",
      "Appreciation potential"
    ]
  },
  {
    title: "Private Equity Fund",
    description: "Direct investments in high-growth companies and strategic acquisitions.",
    returns: "12-15%",
    minimum: "$100,000",
    distribution: "Annual",
    liquidity: "5-7 years",
    icon: <TrendingUp className="h-8 w-8 text-neon-blue" />,
    features: [
      "Access to private companies",
      "Higher return potential",
      "Equity appreciation",
      "Active portfolio management",
      "Exit strategy planning"
    ]
  },
  {
    title: "Balanced Growth Fund",
    description: "Mix of lending, real estate, and equity investments for stable, consistent returns.",
    returns: "9-10%",
    minimum: "$10,000",
    distribution: "Quarterly",
    liquidity: "Quarterly",
    icon: <Shield className="h-8 w-8 text-gold" />,
    features: [
      "Lowest minimum investment",
      "Diversified across strategies",
      "Lower risk profile",
      "Quarterly liquidity",
      "Ideal for conservative investors"
    ]
  }
]

const benefits = [
  {
    icon: <DollarSign className="h-12 w-12 text-gold" />,
    title: "Consistent Returns",
    description: "9-12% annual returns with regular distributions"
  },
  {
    icon: <Shield className="h-12 w-12 text-neon-blue" />,
    title: "Asset-Backed",
    description: "Secured by real assets and collateral"
  },
  {
    icon: <BarChart className="h-12 w-12 text-neon-green" />,
    title: "Diversification",
    description: "Spread risk across multiple investments"
  },
  {
    icon: <TrendingUp className="h-12 w-12 text-gold" />,
    title: "Professional Management",
    description: "Expert portfolio oversight and strategy"
  }
]

const performance = [
  { year: "2024", return: "+11.2%", percentage: "93%" },
  { year: "2023", return: "+10.8%", percentage: "90%" },
  { year: "2022", return: "+9.5%", percentage: "79%" },
  { year: "2021", return: "+12.1%", percentage: "100%" },
]

const steps = [
  {
    title: "Open Account",
    description: "Complete our simple online application and fund your account"
  },
  {
    title: "Choose Investment",
    description: "Select the fund that matches your goals and risk tolerance"
  },
  {
    title: "Start Earning",
    description: "Your money immediately starts working and earning returns"
  },
  {
    title: "Receive Distributions",
    description: "Get regular payments monthly, quarterly, or annually"
  },
  {
    title: "Reinvest or Withdraw",
    description: "Compound your returns or take distributions as income"
  }
]
