import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Star, Heart, ShoppingCart } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Marketplace() {
  const { state } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'course', name: 'Courses' },
    { id: 'design', name: 'Design Assets' },
    { id: 'artwork', name: 'Digital Art' },
    { id: 'music', name: 'Music & Audio' },
    { id: 'video', name: 'Video Content' }
  ]

  const sortOptions = [
    { id: 'featured', name: 'Featured' },
    { id: 'newest', name: 'Newest First' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'rating', name: 'Highest Rated' },
    { id: 'popular', name: 'Most Popular' }
  ]

  // Filter and sort content
  const filteredContent = state.contentItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || item.type === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedContent = [...filteredContent].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.creationDate) - new Date(a.creationDate)
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'popular':
        return b.totalSales - a.totalSales
      default:
        return 0
    }
  })

  const handlePurchase = (contentId) => {
    // In a real app, this would integrate with Stripe
    alert('Purchase functionality would integrate with Stripe payment processing')
  }

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-text">Creator Marketplace</h1>
        <p className="text-muted max-w-2xl mx-auto">
          Discover amazing content from talented creators around the world. 
          From courses to art, find exactly what you're looking for.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="flex items-center space-x-2 bg-surface rounded-lg p-1 border border-gray-200 max-w-2xl mx-auto">
          <Search className="w-5 h-5 text-muted ml-3" />
          <input
            type="text"
            placeholder="Search content, creators, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-3 py-3 focus:outline-none"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-surface border border-gray-300 text-text hover:bg-gray-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-muted">
        Showing {sortedContent.length} result{sortedContent.length !== 1 ? 's' : ''}
        {searchTerm && ` for "${searchTerm}"`}
        {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedContent.map((item) => {
          const creator = state.creators.find(c => c.creatorId === item.creatorId)
          
          return (
            <div key={item.contentId} className="card group hover:shadow-lg transition-all">
              {/* Thumbnail */}
              <div className="aspect-video bg-gray-200 rounded-md mb-4 overflow-hidden relative">
                <img 
                  src={item.thumbnailUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4 text-muted" />
                </button>
              </div>

              {/* Content Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-text mb-1 line-clamp-2">{item.title}</h3>
                  <p className="text-muted text-sm line-clamp-2">{item.description}</p>
                </div>

                {/* Creator */}
                {creator && (
                  <Link 
                    to={`/creator/${creator.creatorId}`}
                    className="flex items-center space-x-2 text-sm hover:text-primary transition-colors"
                  >
                    <img 
                      src={creator.profilePictureUrl}
                      alt={creator.displayName}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="font-medium">{creator.displayName}</span>
                  </Link>
                )}

                {/* Tags */}
                {item.tags && (
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-muted rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Rating and Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-current text-yellow-400" />
                      <span className="font-medium">{item.rating}</span>
                    </div>
                    <span className="text-muted">({item.reviews})</span>
                  </div>
                  <div className="text-muted">{item.totalSales} sales</div>
                </div>

                {/* Price and Purchase */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="text-xl font-bold text-primary">${item.price}</span>
                  <button
                    onClick={() => handlePurchase(item.contentId)}
                    className="btn-primary text-sm px-4 py-2 inline-flex items-center space-x-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Buy Now</span>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty State */}
      {sortedContent.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-text mb-2">No content found</h3>
          <p className="text-muted mb-6">Try adjusting your search terms or filters</p>
          <button
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('all')
              setSortBy('featured')
            }}
            className="btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Load More (for pagination in real app) */}
      {sortedContent.length > 0 && (
        <div className="text-center pt-8">
          <button className="btn-secondary">Load More Content</button>
        </div>
      )}
    </div>
  )
}