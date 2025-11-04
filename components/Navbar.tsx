import Link from 'next/link'
import { Home, Target, Users, TrendingUp, FileText, MessageSquare } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="bg-charcoal/80 backdrop-blur-lg border-b border-neon-blue/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-gradient-gold">PartnerTech.ai</h1>
          </Link>
          
          <nav className="flex space-x-1">
            <NavLink href="/dashboard" icon={<Home className="h-4 w-4" />}>
              Dashboard
            </NavLink>
            <NavLink href="/leads" icon={<Target className="h-4 w-4" />}>
              Leads
            </NavLink>
            <NavLink href="/clients" icon={<Users className="h-4 w-4" />}>
              Clients
            </NavLink>
            <NavLink href="/deals" icon={<TrendingUp className="h-4 w-4" />}>
              Deals
            </NavLink>
            <NavLink href="/documents" icon={<FileText className="h-4 w-4" />}>
              Documents
            </NavLink>
            <NavLink href="/communications" icon={<MessageSquare className="h-4 w-4" />}>
              Comms
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  )
}

function NavLink({ 
  href, 
  icon, 
  children 
}: { 
  href: string
  icon: React.ReactNode
  children: React.ReactNode 
}) {
  return (
    <Link
      href={href}
      className="flex items-center space-x-2 text-gray-300 hover:text-gold hover:bg-gold/10 transition px-3 py-2 rounded-lg text-sm font-medium"
    >
      {icon}
      <span>{children}</span>
    </Link>
  )
}
