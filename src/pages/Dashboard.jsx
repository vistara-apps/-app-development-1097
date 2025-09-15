import React from 'react'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Eye,
  Plus,
  ArrowUpRight,
  Calendar,
  Star
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Dashboard() {
  const { state, getCurrentCreator, getCreatorContent } = useApp()
  const currentCreator = getCurrentCreator()
  const creatorContent = currentCreator ? getCreatorContent(currentCreator.creatorId) : []

  if (!state.user) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold text-text mb-4">Welcome to CreatorConnect</h1>
        <p className="text-muted mb-8">Please sign in to access your dashboard</p>
        <button className="btn-primary">Sign In</button>
      </div>
    )
  }

  const stats = [
    {
      title: 'Total Earnings',
      value: `$${currentCreator?.totalEarnings?.toLocaleString() || '0'}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Total Sales',
      value: currentCreator?.totalSales?.toLocaleString() || '0',
      change: '+8.2%',
      icon: TrendingUp,
      color: 'text-blue-600'
    },
    {
      title: 'Active Content',
      value: creatorContent.length.toString(),
      change: '+2',
      icon: Eye,
      color: 'text-purple-600'
    },
    {
      title: 'Collaborations',
      value: '3',
      change: '+1',
      icon: Users,
      color: 'text-orange-600'
    }
  ]

  const recentActivity = [
    { type: 'sale', content: 'AI Art Masterclass Bundle', amount: '$49.99', time: '2 hours ago' },
    { type: 'collaboration', content: 'New collaboration request', amount: '', time: '4 hours ago' },
    { type: 'sale', content: 'Cyberpunk Art Pack', amount: '$19.99', time: '6 hours ago' },
    { type: 'pricing', content: 'Price optimization suggested', amount: '', time: '1 day ago' }
  ]

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Dashboard</h1>
          <p className="text-muted">Welcome back, {state.user.name}</p>
        </div>
        <Link to="/upload" className="btn-primary inline-flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Upload Content</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-gray-100`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className={`text-sm font-medium ${stat.color}`}>
                {stat.change}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-text">{stat.value}</div>
              <div className="text-muted text-sm">{stat.title}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Content Performance */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text">Your Content</h2>
              <Link to="/upload" className="text-primary hover:text-primary/80 text-sm font-medium">
                Upload New
              </Link>
            </div>
            
            <div className="space-y-4">
              {creatorContent.map((item) => (
                <div key={item.contentId} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <img 
                    src={item.thumbnailUrl} 
                    alt={item.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-text truncate">{item.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted">
                      <span>{item.totalSales} sales</span>
                      <span>${item.price}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-current text-yellow-400" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-text">${(item.totalSales * item.price).toFixed(2)}</div>
                    <div className="text-sm text-muted">Revenue</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Earnings Chart Placeholder */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text mb-6">Earnings Overview</h2>
            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center text-muted">
                <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                <div className="text-sm">Earnings chart would appear here</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card">
            <h2 className="text-lg font-semibold text-text mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/upload" className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Plus className="w-4 h-4 text-primary" />
                </div>
                <span className="font-medium text-text">Upload Content</span>
              </Link>
              <Link to="/collaborate" className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-orange-600" />
                </div>
                <span className="font-medium text-text">Start Collaboration</span>
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-lg font-semibold text-text mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 pb-3 border-b border-gray-100 last:border-b-0">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-text">{activity.content}</div>
                    <div className="text-xs text-muted">{activity.time}</div>
                  </div>
                  {activity.amount && (
                    <div className="text-sm font-medium text-green-600">{activity.amount}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="card">
            <h2 className="text-lg font-semibold text-text mb-4">AI Recommendations</h2>
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="text-sm font-medium text-blue-800 mb-1">Pricing Optimization</div>
                <div className="text-xs text-blue-600">Consider increasing "AI Art Masterclass" price to $59.99 based on demand trends</div>
              </div>
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="text-sm font-medium text-green-800 mb-1">Content Suggestion</div>
                <div className="text-xs text-green-600">Tutorial content is trending. Consider creating a beginner's guide</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}