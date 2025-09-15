import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { TrendingUp, DollarSign, Eye, Download, Users, Calendar } from 'lucide-react'
import RevenueChart from '../components/RevenueChart'

function Analytics() {
  const { state } = useApp()
  const [timeRange, setTimeRange] = useState('30d')

  const timeRanges = [
    { id: '7d', label: 'Last 7 days' },
    { id: '30d', label: 'Last 30 days' },
    { id: '90d', label: 'Last 90 days' },
    { id: '1y', label: 'Last year' }
  ]

  const metrics = [
    {
      title: 'Total Revenue',
      value: '$2,847',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      description: 'Compared to previous period'
    },
    {
      title: 'Content Views',
      value: '15.2K',
      change: '+8.2%',
      changeType: 'positive',
      icon: Eye,
      description: 'Total views across all content'
    },
    {
      title: 'Downloads',
      value: '245',
      change: '+15.3%',
      changeType: 'positive',
      icon: Download,
      description: 'Successful purchases'
    },
    {
      title: 'Collaboration Revenue',
      value: '$1,230',
      change: '+22.1%',
      changeType: 'positive',
      icon: Users,
      description: 'From shared projects'
    }
  ]

  const topContent = [
    {
      title: 'Cyberpunk City Collection',
      views: '3.2K',
      revenue: '$1,247',
      sales: 156,
      type: 'image'
    },
    {
      title: 'Ambient Forest Sounds',
      views: '2.8K',
      revenue: '$890',
      sales: 89,
      type: 'audio'
    },
    {
      title: 'Digital Art Tutorial',
      views: '1.9K',
      revenue: '$540',
      sales: 45,
      type: 'video'
    }
  ]

  const recentActivity = [
    {
      type: 'sale',
      content: 'Cyberpunk City Collection',
      amount: '$29.99',
      time: '2 hours ago',
      buyer: 'Anonymous'
    },
    {
      type: 'collaboration',
      content: 'Music Video Project',
      amount: '$150.00',
      time: '5 hours ago',
      buyer: 'Revenue Split'
    },
    {
      type: 'sale',
      content: 'Ambient Forest Sounds',
      amount: '$19.99',
      time: '1 day ago',
      buyer: 'Anonymous'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text">Analytics</h1>
          <p className="text-muted mt-2">
            Track your performance and optimize your creator business.
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none w-fit"
        >
          {timeRanges.map(range => (
            <option key={range.id} value={range.id}>{range.label}</option>
          ))}
        </select>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-primary/10`}>
                <metric.icon className="h-6 w-6 text-primary" />
              </div>
              <span className={`text-sm font-medium ${
                metric.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.change}
              </span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-text mb-1">{metric.value}</h3>
              <p className="text-sm text-muted">{metric.title}</p>
              <p className="text-xs text-muted mt-1">{metric.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text">Revenue Trends</h2>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-muted">Revenue</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-muted">Collaborations</span>
            </div>
          </div>
        </div>
        <RevenueChart />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Top Content */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text mb-6">Top Performing Content</h2>
          <div className="space-y-4">
            {topContent.map((content, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-medium text-text">{content.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-muted mt-1">
                    <span className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{content.views}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Download className="h-4 w-4" />
                      <span>{content.sales}</span>
                    </span>
                    <span className="capitalize">{content.type}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text">{content.revenue}</p>
                  <p className="text-sm text-muted">Revenue</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-full ${
                  activity.type === 'sale' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {activity.type === 'sale' ? (
                    <DollarSign className="h-4 w-4" />
                  ) : (
                    <Users className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-text">
                    {activity.type === 'sale' ? 'Sale' : 'Collaboration Payout'}
                  </p>
                  <p className="text-sm text-muted">{activity.content}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text">{activity.amount}</p>
                  <p className="text-xs text-muted">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics