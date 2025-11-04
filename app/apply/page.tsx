'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { Building2, User, DollarSign, FileText, Upload, CheckCircle, PenTool } from 'lucide-react'

interface ApplicationData {
  // Business Information
  businessName: string
  dbaName: string
  ein: string
  businessType: string
  industry: string
  yearsInBusiness: string
  numberOfEmployees: string
  annualRevenue: string
  
  // Contact Information
  firstName: string
  lastName: string
  title: string
  email: string
  phone: string
  
  // Loan Details
  loanAmount: string
  loanPurpose: string
  loanType: string
  
  // Address
  businessAddress: string
  city: string
  state: string
  zipCode: string
  
  // Banking Information
  bankName: string
  accountType: string
  averageBalance: string
  
  // Documents (placeholder for file uploads)
  documents: File[]
  
  // Signature
  signatureName: string
  signatureDate: string
  agreedToTerms: boolean
}

const initialFormData: ApplicationData = {
  businessName: '',
  dbaName: '',
  ein: '',
  businessType: '',
  industry: '',
  yearsInBusiness: '',
  numberOfEmployees: '',
  annualRevenue: '',
  firstName: '',
  lastName: '',
  title: '',
  email: '',
  phone: '',
  loanAmount: '',
  loanPurpose: '',
  loanType: '',
  businessAddress: '',
  city: '',
  state: '',
  zipCode: '',
  bankName: '',
  accountType: '',
  averageBalance: '',
  documents: [],
  signatureName: '',
  signatureDate: new Date().toISOString().split('T')[0],
  agreedToTerms: false
}

export default function ApplyPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<ApplicationData>(initialFormData)
  const [currentStep, setCurrentStep] = useState(1)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setUploadedFiles(prev => [...prev, ...files])
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // PLACEHOLDER - Replace with real API call
    setTimeout(() => {
      console.log('Application submitted:', formData)
      console.log('Files:', uploadedFiles)
      setIsSubmitting(false)
      setSubmittedSuccessfully(true)
      
      // Redirect to dashboard after 3 seconds
      setTimeout(() => {
        router.push('/dashboard')
      }, 3000)
    }, 1500)
  }

  const steps = [
    { number: 1, title: 'Business Info', icon: <Building2 className="h-5 w-5" /> },
    { number: 2, title: 'Contact Details', icon: <User className="h-5 w-5" /> },
    { number: 3, title: 'Loan Request', icon: <DollarSign className="h-5 w-5" /> },
    { number: 4, title: 'Documents', icon: <Upload className="h-5 w-5" /> },
    { number: 5, title: 'Sign & Submit', icon: <PenTool className="h-5 w-5" /> }
  ]

  if (submittedSuccessfully) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="bg-charcoal border border-neon-green/30 rounded-2xl p-12 text-center glow-neon">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neon-green/20 mb-6">
              <CheckCircle className="h-10 w-10 text-neon-green" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">Application Submitted!</h1>
            <p className="text-xl text-gray-300 mb-6">
              Thank you for applying with Saint Vision Group. Your application has been received and is now being reviewed.
            </p>
            <div className="bg-charcoal-light border border-gold/20 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">What's Next?</h3>
              <ul className="text-gray-300 text-left space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                  <span>Our AI will enrich your application data and score your intent</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                  <span>An agent will review your application within 24 hours</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                  <span>You'll receive a call or email with next steps</span>
                </li>
              </ul>
            </div>
            <p className="text-gray-400">Redirecting to dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Loan Application</h1>
          <p className="text-gray-400">Complete your application to get approved in 24 hours</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex-1">
                <div className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step.number 
                      ? 'bg-gold border-gold text-charcoal' 
                      : 'border-gray-600 text-gray-600'
                  }`}>
                    {step.icon}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 ${
                      currentStep > step.number ? 'bg-gold' : 'bg-gray-600'
                    }`} />
                  )}
                </div>
                <p className={`text-xs mt-2 ${
                  currentStep >= step.number ? 'text-white' : 'text-gray-600'
                }`}>
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-charcoal border border-gold/20 rounded-xl p-8">
          {/* Step 1: Business Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Building2 className="h-6 w-6 text-gold mr-2" />
                Business Information
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Business Name *</label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="Your Company LLC"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">DBA Name (if applicable)</label>
                  <input
                    type="text"
                    name="dbaName"
                    value={formData.dbaName}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="Doing Business As"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">EIN *</label>
                  <input
                    type="text"
                    name="ein"
                    value={formData.ein}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="12-3456789"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Business Type *</label>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  >
                    <option value="">Select Type</option>
                    <option value="LLC">LLC</option>
                    <option value="Corporation">Corporation</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Sole Proprietorship">Sole Proprietorship</option>
                    <option value="Non-Profit">Non-Profit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Industry *</label>
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  >
                    <option value="">Select Industry</option>
                    <option value="Technology">Technology</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Retail">Retail</option>
                    <option value="Construction">Construction</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Years in Business *</label>
                  <input
                    type="number"
                    name="yearsInBusiness"
                    value={formData.yearsInBusiness}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="5"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Number of Employees *</label>
                  <input
                    type="number"
                    name="numberOfEmployees"
                    value={formData.numberOfEmployees}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="25"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Annual Revenue *</label>
                  <select
                    name="annualRevenue"
                    value={formData.annualRevenue}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  >
                    <option value="">Select Range</option>
                    <option value="<$500K">Under $500K</option>
                    <option value="$500K-$1M">$500K - $1M</option>
                    <option value="$1M-$5M">$1M - $5M</option>
                    <option value="$5M-$10M">$5M - $10M</option>
                    <option value="$10M+">Over $10M</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Contact Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <User className="h-6 w-6 text-gold mr-2" />
                Contact Information
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="CEO, Owner, President, etc."
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Business Address *</label>
                  <input
                    type="text"
                    name="businessAddress"
                    value={formData.businessAddress}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="123 Main Street"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="CA"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Loan Request */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <DollarSign className="h-6 w-6 text-gold mr-2" />
                Loan Details
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Loan Type *</label>
                  <select
                    name="loanType"
                    value={formData.loanType}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  >
                    <option value="">Select Loan Type</option>
                    <option value="Business Term Loan">Business Term Loan</option>
                    <option value="Line of Credit">Line of Credit</option>
                    <option value="SBA Loan">SBA Loan</option>
                    <option value="Equipment Financing">Equipment Financing</option>
                    <option value="Commercial Real Estate">Commercial Real Estate</option>
                    <option value="Working Capital">Working Capital</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Loan Amount Requested *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">$</span>
                    <input
                      type="number"
                      name="loanAmount"
                      value={formData.loanAmount}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-gold transition"
                      placeholder="500,000"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Loan Purpose *</label>
                  <textarea
                    name="loanPurpose"
                    value={formData.loanPurpose}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition resize-none"
                    placeholder="Describe how you plan to use the funds..."
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Bank Name *</label>
                  <input
                    type="text"
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Account Type *</label>
                  <select
                    name="accountType"
                    value={formData.accountType}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  >
                    <option value="">Select Type</option>
                    <option value="Business Checking">Business Checking</option>
                    <option value="Business Savings">Business Savings</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Average Account Balance *</label>
                  <select
                    name="averageBalance"
                    value={formData.averageBalance}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  >
                    <option value="">Select Range</option>
                    <option value="<$10K">Under $10K</option>
                    <option value="$10K-$50K">$10K - $50K</option>
                    <option value="$50K-$100K">$50K - $100K</option>
                    <option value="$100K+">Over $100K</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Documents */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Upload className="h-6 w-6 text-gold mr-2" />
                Upload Documents
              </h2>
              
              <div className="bg-charcoal-light border-2 border-dashed border-gold/30 rounded-xl p-8">
                <input
                  type="file"
                  id="file-upload"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="text-center">
                    <Upload className="h-12 w-12 text-gold mx-auto mb-4" />
                    <p className="text-white font-semibold mb-2">Click to upload documents</p>
                    <p className="text-gray-400 text-sm">
                      Tax returns, bank statements, financial statements, ID
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                      Supported: PDF, DOC, DOCX, JPG, PNG (Max 10MB each)
                    </p>
                  </div>
                </label>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-white font-semibold mb-2">Uploaded Files:</h3>
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-charcoal-light rounded-lg p-3">
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 text-gold mr-2" />
                        <span className="text-white text-sm">{file.name}</span>
                        <span className="text-gray-500 text-xs ml-2">
                          ({(file.size / 1024 / 1024).toFixed(2)} MB)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-400 hover:text-red-300 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="bg-neon-blue/10 border border-neon-blue/30 rounded-lg p-4">
                <h4 className="text-neon-blue font-semibold mb-2">Required Documents:</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Last 2 years of business tax returns</li>
                  <li>• Last 3 months of business bank statements</li>
                  <li>• Personal & business financial statements</li>
                  <li>• Government-issued photo ID</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 5: Sign & Submit */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <PenTool className="h-6 w-6 text-gold mr-2" />
                Digital Signature & Agreement
              </h2>
              
              <div className="bg-charcoal-light border border-gold/20 rounded-lg p-6 max-h-96 overflow-y-auto">
                <h3 className="text-white font-semibold mb-3">Terms & Conditions</h3>
                <div className="text-gray-400 text-sm space-y-3">
                  <p>By signing this application, I certify that:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>All information provided is true and accurate to the best of my knowledge</li>
                    <li>I authorize Saint Vision Group to obtain credit reports and verify information</li>
                    <li>I understand that providing false information may result in denial or revocation of credit</li>
                    <li>I have read and agree to the terms of service and privacy policy</li>
                    <li>I consent to electronic communications regarding my application</li>
                  </ul>
                  <p className="mt-4">
                    This application does not guarantee loan approval. All loans are subject to credit approval and underwriting review.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Full Legal Name *</label>
                  <input
                    type="text"
                    name="signatureName"
                    value={formData.signatureName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">Date *</label>
                  <input
                    type="date"
                    name="signatureDate"
                    value={formData.signatureDate}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-charcoal-light border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                  />
                </div>
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  name="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={handleInputChange}
                  required
                  className="mt-1 h-5 w-5 text-gold focus:ring-gold border-gold/20 rounded"
                />
                <label className="ml-3 text-gray-300 text-sm">
                  I agree to the terms and conditions stated above and certify that the information provided is accurate *
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gold/10">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="bg-charcoal-light border border-gold/20 text-white px-6 py-3 rounded-lg font-semibold hover:border-gold transition"
              >
                Previous
              </button>
            ) : (
              <div />
            )}
            
            {currentStep < 5 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="bg-gold hover:bg-gold-dark text-charcoal px-8 py-3 rounded-lg font-semibold transition"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting || !formData.agreedToTerms}
                className={`px-8 py-3 rounded-lg font-semibold transition ${
                  isSubmitting || !formData.agreedToTerms
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-neon-green hover:bg-neon-green/80 text-charcoal'
                }`}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
