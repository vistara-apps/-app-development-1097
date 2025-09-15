import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  LayoutDashboard, 
  ShoppingBag, 
  Upload, 
  Users, 
  User, 
  Bell,
  Search,
  Menu,
  X
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
  { name: 'Upload', href: '/upload', icon: Upload },
  { name: 'Collaborate', href: '/collaborate', icon: Users },
]

export default function Layout({ children }) {
  const { state } = useApp()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg"></div>
              <span className="text-xl font-bold text-text">CreatorConnect</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-muted hover:text-text hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            {/* Search and User Menu */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="hidden md:flex items-center space-x-2 bg-gray-100 rounded-md px-3 py-2">
                <Search className="w-4 h-4 text-muted" />
                <input
                  type="text"
                  placeholder="Search creators, content..."
                  className="bg-transparent text-sm focus:outline-none w-64"
                />
              </div>

              {/* Notifications */}
              <button className="p-2 text-muted hover:text-text transition-colors">
                <Bell className="w-5 h-5" />
              </button>

              {/* User Profile */}
              {state.user ? (
                <Link to="/profile" className="flex items-center space-x-2">
                  <img
                    src={state.user.avatar}
                    alt={state.user.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="hidden md:block text-sm font-medium text-text">
                    {state.user.name}
                  </span>
                </Link>
              ) : (
                <button className="btn-primary text-sm">Sign In</button>
              )}

              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 text-muted hover:text-text"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-surface">
            <div className="container py-4">
              <nav className="space-y-2">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-muted hover:text-text hover:bg-gray-100'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-20">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-br from-primary to-accent rounded"></div>
                <span className="font-bold text-text">CreatorConnect</span>
              </div>
              <p className="text-muted text-sm">
                Your Creator Economy Hub: Monetize Freely, Collaborate Seamlessly.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-text mb-3">Platform</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li><Link to="/marketplace" className="hover:text-text">Marketplace</Link></li>
                <li><Link to="/collaborate" className="hover:text-text">Collaboration</Link></li>
                <li><Link to="/upload" className="hover:text-text">Upload Content</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-text mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li><a href="#" className="hover:text-text">Help Center</a></li>
                <li><a href="#" className="hover:text-text">Contact Us</a></li>
                <li><a href="#" className="hover:text-text">Community</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-text mb-3">Legal</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li><a href="#" className="hover:text-text">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-text">Terms of Service</a></li>
                <li><a href="#" className="hover:text-text">Licensing</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-muted">
            © 2024 CreatorConnect. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}