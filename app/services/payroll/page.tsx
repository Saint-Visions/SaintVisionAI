import Link from 'next/link'
import { Shield, CheckCircle, ArrowRight, Users, Clock, FileText, DollarSign } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PayrollPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <Shield className="h-16 w-16 text-gold mx-auto" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Payroll</span>{' '}
              <span className="text-gradient-gold">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Streamlined payroll management with automated tax filing, direct deposit, and full compliance for businesses of all sizes.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {features.map((feature, index) => (
              <div key={index} className="bg-charcoal border border-gold/20 rounded-xl p-8 hover:border-gold transition">
                <div className="mb-4 text-gold">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Pricing Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Simple, Transparent Pricing</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <div key={index} className={`rounded-xl p-8 ${plan.popular ? 'bg-gradient-to-b from-gold to-gold-dark glow-gold' : 'bg-charcoal border border-gold/20'}`}>
                  {plan.popular && (
                    <div className="bg-charcoal text-gold px-4 py-1 rounded-full text-sm font-bold inline-block mb-4">
                      Most Popular
                    </div>
                  )}
                  <h3 className={`text-3xl font-bold mb-2 ${plan.popular ? 'text-charcoal' : 'text-white'}`}>{plan.name}</h3>
                  <p className={`mb-6 ${plan.popular ? 'text-charcoal/80' : 'text-gray-400'}`}>{plan.description}</p>
                  <div className="mb-6">
                    <div className={`text-5xl font-bold ${plan.popular ? 'text-charcoal' : 'text-gold'}`}>
                      {plan.price}
                    </div>
                    <div className={`text-sm ${plan.popular ? 'text-charcoal/70' : 'text-gray-500'}`}>{plan.period}</div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className={`h-5 w-5 mr-2 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-charcoal' : 'text-neon-green'}`} />
                        <span className={`text-sm ${plan.popular ? 'text-charcoal' : 'text-gray-300'}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link 
                    href="/dashboard"
                    className={`block text-center px-6 py-3 rounded-lg font-bold transition ${
                      plan.popular 
                        ? 'bg-charcoal text-gold hover:bg-charcoal-light' 
                        : 'bg-gold text-charcoal hover:bg-gold-dark'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-gold/30 rounded-2xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Why Choose Our Payroll Services</h2>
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
            <h2 className="text-4xl font-bold text-charcoal mb-4">Automate Your Payroll Today</h2>
            <p className="text-xl text-charcoal/80 mb-8">
              Save time, reduce errors, and stay compliant with automated payroll
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/dashboard"
                className="bg-charcoal hover:bg-charcoal-light text-gold px-10 py-4 rounded-lg font-bold text-lg transition inline-flex items-center justify-center"
              >
                Start Free Trial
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

const features = [
  {
    title: "Automated Payroll",
    description: "Run payroll in minutes with automated calculations and direct deposit.",
    icon: <Clock className="h-12 w-12" />,
    benefits: [
      "Automatic tax calculations",
      "Direct deposit to employees",
      "Recurring payroll schedules",
      "Unlimited pay runs"
    ]
  },
  {
    title: "Tax Filing & Compliance",
    description: "Automatic tax filing and payments to federal, state, and local agencies.",
    icon: <FileText className="h-12 w-12" />,
    benefits: [
      "Federal & state tax filing",
      "W-2 and 1099 generation",
      "New hire reporting",
      "Year-end tax forms"
    ]
  },
  {
    title: "Employee Self-Service",
    description: "Give employees 24/7 access to pay stubs, tax forms, and time off requests.",
    icon: <Users className="h-12 w-12" />,
    benefits: [
      "Online pay stub access",
      "W-2/W-4 management",
      "Time-off requests",
      "Direct deposit changes"
    ]
  },
  {
    title: "Time & Attendance",
    description: "Track employee hours, overtime, and time off with integrated time tracking.",
    icon: <Clock className="h-12 w-12" />,
    benefits: [
      "Mobile time clock",
      "GPS location tracking",
      "Overtime calculations",
      "PTO accrual tracking"
    ]
  },
  {
    title: "Benefits Management",
    description: "Manage health insurance, 401(k), and other benefits in one place.",
    icon: <Shield className="h-12 w-12" />,
    benefits: [
      "Benefits enrollment",
      "401(k) integration",
      "Health insurance deductions",
      "FSA/HSA management"
    ]
  },
  {
    title: "Reporting & Analytics",
    description: "Real-time insights into labor costs, tax liabilities, and payroll trends.",
    icon: <FileText className="h-12 w-12" />,
    benefits: [
      "Labor cost reports",
      "Tax liability tracking",
      "Custom report builder",
      "Export to accounting software"
    ]
  }
]

const pricingPlans = [
  {
    name: "Essential",
    description: "Perfect for small businesses",
    price: "$39",
    period: "per month + $5/employee",
    features: [
      "Automated payroll processing",
      "Direct deposit",
      "Tax filing & payments",
      "W-2 and 1099 filing",
      "Employee self-service portal",
      "Basic reporting",
      "Email support"
    ],
    popular: false
  },
  {
    name: "Professional",
    description: "Full-featured payroll solution",
    price: "$79",
    period: "per month + $8/employee",
    features: [
      "Everything in Essential",
      "Time & attendance tracking",
      "PTO accrual & tracking",
      "Benefits management",
      "Advanced reporting",
      "Accounting software integration",
      "Phone & email support",
      "Dedicated account manager"
    ],
    popular: true
  }
]

const benefits = [
  {
    icon: <Clock className="h-12 w-12 text-gold" />,
    title: "Save Time",
    description: "Automate payroll and save 4+ hours per pay period"
  },
  {
    icon: <Shield className="h-12 w-12 text-neon-blue" />,
    title: "Stay Compliant",
    description: "Automatic tax filing and regulatory compliance"
  },
  {
    icon: <DollarSign className="h-12 w-12 text-neon-green" />,
    title: "Reduce Errors",
    description: "Eliminate manual calculations and mistakes"
  },
  {
    icon: <Users className="h-12 w-12 text-gold" />,
    title: "Employee Satisfaction",
    description: "On-time payments and self-service access"
  }
]
