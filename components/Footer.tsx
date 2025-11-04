import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-gold/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-gold font-bold text-lg mb-4">PartnerTech.ai</h3>
            <p className="text-gray-400 text-sm">
              AI-powered brokerage platform for commercial lending, real estate financing, and investment solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/dashboard" className="text-gray-400 hover:text-gold transition">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/leads" className="text-gray-400 hover:text-gold transition">
                  Leads
                </Link>
              </li>
              <li>
                <Link href="/clients" className="text-gray-400 hover:text-gold transition">
                  Clients
                </Link>
              </li>
              <li>
                <Link href="/deals" className="text-gray-400 hover:text-gold transition">
                  Deals
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-gold transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-gold transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="text-gray-400 hover:text-gold transition">
                  Compliance
                </Link>
              </li>
              <li>
                <Link href="/security" className="text-gray-400 hover:text-gold transition">
                  Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Saint Vision Group</li>
              <li>(949) 997-2097</li>
              <li>
                <a href="https://saintvisiongroup.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition">
                  saintvisiongroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gold/10 mt-8 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Saint Vision Group. All rights reserved.</p>
          <p className="mt-2">
            PartnerTech.ai is a proprietary platform for internal agent use only. 
            Not for public distribution.
          </p>
        </div>
      </div>
    </footer>
  )
}
