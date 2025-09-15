import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { MapPin, Calendar, ExternalLink, Users, TrendingUp } from 'lucide-react'
import ContentCard from '../components/ContentCard'

function CreatorProfile() {
  const { creatorId } = useParams()
  const { state } = useApp()
  
  const creator = state.creators.find(c => c.creatorId === creatorId)
  const creatorContent = state.contentItems.filter(item => item.creatorId === creatorId)
  
  if (!creator) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text">Creator not found</h1>
        <Link to="/marketplace" className="text-primary hover:text-primary/80 mt-4 inline-block">
          Back to Marketplace
        </Link>
      </div>
    )
  }

  const totalSales = creatorContent.reduce((sum, item) => sum + item.totalSales, 0)
  const totalRevenue = creatorContent.reduce((sum, item) => sum + (item.price * item.totalSales), 0)

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={creator.profilePictureUrl}
            alt={creator.displayName}
            className="w-32 h-32 rounded-xl object-cover mx-auto md:mx-0"
          />
          
          <div className="flex-1 space-y-4 text-center md:text-left">
            <div>
              <h1 className="text-3xl font-bold text-text">{creator.displayName}</h1>
              <p className="text-muted mt-2 leading-relaxed">{creator.bio}</p>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-muted">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Joined January 2024</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{totalSales} sales</span>
              </div>
              <div className="flex items-center space-x-1">
                <TrendingUp className="h-4 w-4" />
                <span>${totalRevenue.toFixed(2)} earned</span>
              </div>
            </div>

            {/* Social Links */}
            {creator.socialLinks && (
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {Object.entries(creator.socialLinks).map(([platform, handle]) => (
                  <a
                    key={platform}
                    href={`#${handle}`}
                    className="flex items-center space-x-1 text-primary hover:text-primary/80 text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span className="capitalize">{platform}</span>
                  </a>
                ))}
              </div>
            )}

            {/* Subscription Badge */}
            <div className="flex justify-center md:justify-start">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                creator.subscriptionPlan === 'premium' 
                  ? 'bg-purple-100 text-purple-800'
                  : creator.subscriptionPlan === 'pro'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {creator.subscriptionPlan.charAt(0).toUpperCase() + creator.subscriptionPlan.slice(1)} Creator
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary mb-2">{creatorContent.length}</div>
          <div className="text-muted">Content Items</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary mb-2">{totalSales}</div>
          <div className="text-muted">Total Sales</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary mb-2">${totalRevenue.toFixed(0)}</div>
          <div className="text-muted">Revenue Generated</div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-text">Content by {creator.displayName}</h2>
          <select className="px-4 py-2 border border-gray-200 rounded-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none">
            <option>All Content</option>
            <option>Images</option>
            <option>Audio</option>
            <option>Videos</option>
            <option>Documents</option>
          </select>
        </div>
        
        {creatorContent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {creatorContent.map((content) => (
              <ContentCard 
                key={content.contentId} 
                content={content} 
                variant="purchase" 
              />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-text">No content available</h3>
                <p className="text-muted">This creator hasn't published any content yet.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CreatorProfile