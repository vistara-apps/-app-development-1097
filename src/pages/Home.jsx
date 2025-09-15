import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp, Users, DollarSign, Zap } from 'lucide-react'

function Home() {
  const features = [
    {
      icon: Store,
      title: 'Creator Storefronts',
      description: 'Build your professional presence with personalized pages to showcase and sell your content.'
    },
    {
      icon: Users,
      title: 'Content Collaboration',
      description: 'Remix existing content and collaborate with other creators with automated revenue splits.'
    },
    {
      icon: TrendingUp,
      title: 'AI-Powered Pricing',
      description: 'Optimize your earnings with intelligent, data-driven pricing recommendations.'
    },
    {
      icon: DollarSign,
      title: 'Revenue Sharing',
      description: 'Automated system to split revenue from sales and collaborations fairly and transparently.'
    }
  ]

  const stats = [
    { label: 'Active Creators', value: '10,000+' },
    { label: 'Content Items', value: '50,000+' },
    { label: 'Revenue Generated', value: '$2.5M+' },
    { label: 'Collaborations', value: '5,000+' }
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-text leading-tight">
            Your Creator Economy
            <span className="block text-primary">Hub</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto leading-relaxed">
            Monetize Freely, Collaborate Seamlessly. The platform where independent creators 
            thrive through smart pricing, fair revenue sharing, and meaningful collaborations.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/dashboard" className="btn-primary inline-flex items-center">
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link to="/marketplace" className="btn-secondary">
            Explore Marketplace
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              {stat.value}
            </div>
            <div className="text-muted font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            From content creation to monetization, we provide the tools and insights 
            to help creators build sustainable businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-text mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="card text-center space-y-6 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-text">
            Ready to Transform Your Creative Business?
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto">
            Join thousands of creators who are already building sustainable income 
            streams with CreatorConnect.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/dashboard" className="btn-primary inline-flex items-center">
            Start Creating
            <Zap className="ml-2 h-5 w-5" />
          </Link>
          <Link to="/marketplace" className="btn-secondary">
            Browse Content
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home