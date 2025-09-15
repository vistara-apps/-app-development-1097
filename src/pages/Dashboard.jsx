import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Plus, TrendingUp, DollarSign, Eye, Users } from 'lucide-react'
import ContentCard from '../components/ContentCard'
import RevenueChart from '../components/RevenueChart'

function Dashboard() {
  const { state } = useApp()
  const currentCreator = state.creators.find(c => c.creatorId === state.currentUser?.creatorId)
  const userContent = state.contentItems.filter(item => item.creatorId === state.currentUser?.creatorId)

  const stats = [
    {
      label: 'Total Revenue',
      value: '$2,847',
      change: '+12%',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      label: 'Content Views',
      value: '15.2K',
      change: '+8%',
      icon: Eye,
      color: 'text-blue-600'
    },
    {
      label: 'Total Sales',
      value: '245',
      change: '+15%',
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      label: 'Collaborations',
      value: '12',
      change: '+3',
      icon: Users,
      color: 'text-orange-600'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text">
            Welcome back, {currentCreator?.displayName}
          </h1>
          <p className="text-muted mt-1">
            Here's what's happening with your creator business today.
          </p>
        </div>
        <Link to="/upload" className="btn-primary inline-flex items-center w-fit">
          <Plus className="h-5 w-5 mr-2" />
          Upload Content
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">{stat.label}</p>
                <p className="text-2xl font-bold text-text mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.color}`}>{stat.change} from last month</p>
              </div>
              <div className={`p-3 rounded-lg bg-gray-50`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text">Revenue Overview</h2>
          <select className="text-sm border border-gray-200 rounded-md px-3 py-1">
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>Last year</option>
          </select>
        </div>
        <RevenueChart />
      </div>

      {/* Recent Content */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text">Your Content</h2>
          <Link to="/marketplace" className="text-primary hover:text-primary/80 font-medium">
            View all
          </Link>
        </div>
        
        {userContent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userContent.slice(0, 6).map((content) => (
              <ContentCard key={content.contentId} content={content} variant="preview" />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                <Plus className="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-text">No content yet</h3>
                <p className="text-muted">Upload your first piece of content to get started.</p>
              </div>
              <Link to="/upload" className="btn-primary inline-flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Upload Content
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard