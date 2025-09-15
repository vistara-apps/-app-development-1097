import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, TrendingUp, Users, Zap, Shield } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Home() {
  const { state } = useApp()

  const features = [
    {
      icon: Star,
      title: 'Creator Storefronts',
      description: 'Personalized pages to showcase and sell your content with professional branding.'
    },
    {
      icon: Users,
      title: 'Content Collaboration',
      description: 'Remix existing content and collaborate with automatic revenue splits.'
    },
    {
      icon: TrendingUp,
      title: 'AI Dynamic Pricing',
      description: 'Optimize your earnings with AI-powered pricing recommendations.'
    },
    {
      icon: Zap,
      title: 'Automated Payouts',
      description: 'Seamless revenue sharing and instant payments to all collaborators.'
    },
    {
      icon: Shield,
      title: 'IP Management',
      description: 'Secure licensing system with clear usage rights and protection.'
    }
  ]

  const topCreators = state.creators.slice(0, 3)
  const featuredContent = state.contentItems.slice(0, 4)

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-text leading-tight">
            Your Creator Economy 
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Hub</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Monetize Freely, Collaborate Seamlessly. The platform that empowers creators 
            to maximize earnings through intelligent pricing, seamless collaboration, and 
            automated revenue sharing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard" className="btn-primary inline-flex items-center space-x-2">
              <span>Start Creating</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/marketplace" className="btn-secondary">
              Explore Marketplace
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-surface py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-text">10,000+</div>
              <div className="text-muted">Active Creators</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-text">$2.5M+</div>
              <div className="text-muted">Creator Earnings</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-text">50,000+</div>
              <div className="text-muted">Content Items</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-text">98%</div>
              <div className="text-muted">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-16">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold text-text">Everything You Need to Succeed</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Our platform provides comprehensive tools for content creation, collaboration, 
            and monetization in the modern creator economy.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text">{feature.title}</h3>
              <p className="text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Content */}
      <section className="container py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text">Featured Content</h2>
            <p className="text-muted">Discover amazing content from our top creators</p>
          </div>
          <Link to="/marketplace" className="btn-secondary">View All</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredContent.map((item) => (
            <div key={item.contentId} className="card group hover:shadow-lg transition-all">
              <div className="aspect-video bg-gray-200 rounded-md mb-4 overflow-hidden">
                <img 
                  src={item.thumbnailUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <h3 className="font-semibold text-text mb-2 line-clamp-2">{item.title}</h3>
              <p className="text-muted text-sm mb-3 line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary">${item.price}</span>
                <div className="flex items-center space-x-1 text-sm text-muted">
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <span>{item.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Creators */}
      <section className="bg-surface py-16">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold text-text">Top Creators</h2>
            <p className="text-muted">Meet some of our most successful creators</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topCreators.map((creator) => (
              <Link 
                key={creator.creatorId}
                to={`/creator/${creator.creatorId}`}
                className="card text-center group hover:shadow-lg transition-all"
              >
                <img 
                  src={creator.profilePictureUrl}
                  alt={creator.displayName}
                  className="w-20 h-20 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-text mb-2">{creator.displayName}</h3>
                <p className="text-muted text-sm mb-4 line-clamp-2">{creator.bio}</p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <div className="text-lg font-bold text-text">{creator.totalSales}</div>
                    <div className="text-xs text-muted">Sales</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-text">${creator.totalEarnings.toLocaleString()}</div>
                    <div className="text-xs text-muted">Earnings</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Creator Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators who are already monetizing their content 
            and building sustainable businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/profile" className="bg-white text-primary px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors">
              Create Account
            </Link>
            <Link to="/marketplace" className="border border-white/30 px-8 py-3 rounded-md font-medium hover:bg-white/10 transition-colors">
              Explore Content
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}