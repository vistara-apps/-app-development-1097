import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  Star, 
  MapPin, 
  Calendar, 
  ExternalLink, 
  Heart, 
  Share2,
  MessageCircle,
  Grid,
  List,
  Filter
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Creator() {
  const { id } = useParams()
  const { state, getCreatorContent } = useApp()
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('newest')
  
  const creator = state.creators.find(c => c.creatorId === id)
  const creatorContent = creator ? getCreatorContent(creator.creatorId) : []

  const sortedContent = [...creatorContent].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.creationDate) - new Date(a.creationDate)
      case 'oldest':
        return new Date(a.creationDate) - new Date(b.creationDate)
      case 'price-high':
        return b.price - a.price
      case 'price-low':
        return a.price - b.price
      case 'popular':
        return b.totalSales - a.totalSales
      default:
        return 0
    }
  })

  if (!creator) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold text-text mb-4">Creator Not Found</h1>
        <p className="text-muted mb-8">The creator you're looking for doesn't exist</p>
        <Link to="/marketplace" className="btn-primary">Browse Marketplace</Link>
      </div>
    )
  }

  const totalRevenue = creatorContent.reduce((total, item) => total + (item.totalSales * item.price), 0)
  const avgRating = creatorContent.length > 0 
    ? creatorContent.reduce((sum, item) => sum + item.rating, 0) / creatorContent.length 
    : 0

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            {/* Profile Image */}
            <img 
              src={creator.profilePictureUrl}
              alt={creator.displayName}
              className="w-32 h-32 rounded-full mx-auto md:mx-0"
            />
            
            {/* Creator Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold text-text mb-2">{creator.displayName}</h1>
              <p className="text-lg text-muted mb-4 max-w-2xl">{creator.bio}</p>
              
              {/* Stats */}
              <div className="flex items-center justify-center md:justify-start space-x-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-text">{creatorContent.length}</div>
                  <div className="text-sm text-muted">Content Items</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-text">{creator.totalSales.toLocaleString()}</div>
                  <div className="text-sm text-muted">Total Sales</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-text">${creator.totalEarnings.toLocaleString()}</div>
                  <div className="text-sm text-muted">Earnings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-text flex items-center justify-center space-x-1">
                    <Star className="w-5 h-5 fill-current text-yellow-400" />
                    <span>{avgRating.toFixed(1)}</span>
                  </div>
                  <div className="text-sm text-muted">Average Rating</div>
                </div>
              </div>

              {/* Social Links */}
              {creator.socialLinks && (
                <div className="flex items-center justify-center md:justify-start space-x-4 mb-6">
                  {Object.entries(creator.socialLinks).map(([platform, handle]) => (
                    <a
                      key={platform}
                      href={`https://${platform}.com/${handle.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-primary transition-colors inline-flex items-center space-x-1"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm">{handle}</span>
                    </a>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-center md:justify-start space-x-3">
                <button className="btn-primary inline-flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>Contact Creator</span>
                </button>
                <button className="btn-secondary inline-flex items-center space-x-2">
                  <Heart className="w-4 h-4" />
                  <span>Follow</span>
                </button>
                <button className="btn-secondary inline-flex items-center space-x-2">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container py-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-text">Content Library</h2>
            <p className="text-muted">Explore {creator.displayName}'s amazing content</p>
          </div>
          
          {/* Controls */}
          <div className="flex items-center space-x-4">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-high">Price: High to Low</option>
              <option value="price-low">Price: Low to High</option>
              <option value="popular">Most Popular</option>
            </select>

            {/* View Mode */}
            <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-surface text-muted hover:text-text'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-surface text-muted hover:text-text'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Grid/List */}
        {sortedContent.length > 0 ? (
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }`}>
            {sortedContent.map((item) => (
              <div key={item.contentId} className={`${
                viewMode === 'grid' 
                  ? 'card group hover:shadow-lg transition-all'
                  : 'card flex items-center space-x-6'
              }`}>
                {/* Thumbnail */}
                <div className={`${
                  viewMode === 'grid' 
                    ? 'aspect-video bg-gray-200 rounded-md mb-4 overflow-hidden'
                    : 'w-24 h-24 bg-gray-200 rounded-md overflow-hidden flex-shrink-0'
                }`}>
                  <img 
                    src={item.thumbnailUrl} 
                    alt={item.title}
                    className={`w-full h-full object-cover ${
                      viewMode === 'grid' ? 'group-hover:scale-105' : ''
                    } transition-transform`}
                  />
                </div>

                {/* Content Info */}
                <div className={`${viewMode === 'grid' ? '' : 'flex-1 min-w-0'}`}>
                  <h3 className={`font-semibold text-text mb-2 ${
                    viewMode === 'grid' ? 'line-clamp-2' : 'truncate'
                  }`}>
                    {item.title}
                  </h3>
                  <p className={`text-muted text-sm mb-3 ${
                    viewMode === 'grid' ? 'line-clamp-2' : 'line-clamp-1'
                  }`}>
                    {item.description}
                  </p>
                  
                  {/* Tags */}
                  {item.tags && viewMode === 'grid' && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-muted rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Stats and Price */}
                  <div className={`flex items-center justify-between ${
                    viewMode === 'grid' ? '' : 'mt-2'
                  }`}>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-current text-yellow-400" />
                        <span className="font-medium">{item.rating}</span>
                        <span className="text-muted">({item.reviews})</span>
                      </div>
                      <div className="text-muted">{item.totalSales} sales</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-primary">${item.price}</div>
                      {viewMode === 'list' && (
                        <button className="btn-primary text-sm px-4 py-1 mt-1">
                          Buy Now
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Buy Button for Grid View */}
                  {viewMode === 'grid' && (
                    <button className="btn-primary w-full mt-4">
                      Buy Now - ${item.price}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-text mb-2">No content yet</h3>
            <p className="text-muted">This creator hasn't published any content yet. Check back later!</p>
          </div>
        )}
      </div>
    </div>
  )
}