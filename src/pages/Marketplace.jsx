import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Search, Filter, Grid, List } from 'lucide-react'
import ContentCard from '../components/ContentCard'

function Marketplace() {
  const { state } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [priceRange, setPriceRange] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('newest')

  const contentTypes = [
    { id: 'all', label: 'All Content' },
    { id: 'image', label: 'Images & Art' },
    { id: 'audio', label: 'Audio' },
    { id: 'video', label: 'Videos' },
    { id: 'document', label: 'Documents' }
  ]

  const priceRanges = [
    { id: 'all', label: 'Any Price' },
    { id: 'free', label: 'Free' },
    { id: '0-10', label: 'Under $10' },
    { id: '10-25', label: '$10 - $25' },
    { id: '25-50', label: '$25 - $50' },
    { id: '50+', label: '$50+' }
  ]

  const sortOptions = [
    { id: 'newest', label: 'Newest First' },
    { id: 'oldest', label: 'Oldest First' },
    { id: 'price-low', label: 'Price: Low to High' },
    { id: 'price-high', label: 'Price: High to Low' },
    { id: 'popular', label: 'Most Popular' }
  ]

  // Filter and sort content
  const filteredContent = state.contentItems
    .filter(item => {
      // Search filter
      if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !item.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }
      
      // Type filter
      if (selectedType !== 'all' && item.type !== selectedType) {
        return false
      }
      
      // Price filter
      if (priceRange !== 'all') {
        if (priceRange === 'free' && item.price > 0) return false
        if (priceRange === '0-10' && (item.price < 0 || item.price > 10)) return false
        if (priceRange === '10-25' && (item.price < 10 || item.price > 25)) return false
        if (priceRange === '25-50' && (item.price < 25 || item.price > 50)) return false
        if (priceRange === '50+' && item.price < 50) return false
      }
      
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.creationDate) - new Date(a.creationDate)
        case 'oldest':
          return new Date(a.creationDate) - new Date(b.creationDate)
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'popular':
          return b.totalSales - a.totalSales
        default:
          return 0
      }
    })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text">Content Marketplace</h1>
        <p className="text-muted mt-2">
          Discover and purchase amazing content from talented creators worldwide.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted" />
          <input
            type="text"
            placeholder="Search content, creators, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>

        {/* Filters Row */}
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Content Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            >
              {contentTypes.map(type => (
                <option key={type.id} value={type.id}>{type.label}</option>
              ))}
            </select>

            {/* Price Range Filter */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            >
              {priceRanges.map(range => (
                <option key={range.id} value={range.id}>{range.label}</option>
              ))}
            </select>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            >
              {sortOptions.map(option => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted">View:</span>
            <div className="flex border border-gray-200 rounded-md overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-white text-muted hover:text-text'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-white text-muted hover:text-text'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-muted">
            {filteredContent.length} {filteredContent.length === 1 ? 'item' : 'items'} found
          </p>
        </div>

        {filteredContent.length > 0 ? (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {filteredContent.map((content) => (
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
              <Filter className="h-12 w-12 text-gray-400 mx-auto" />
              <div>
                <h3 className="text-lg font-medium text-text">No content found</h3>
                <p className="text-muted">Try adjusting your filters or search terms.</p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedType('all')
                  setPriceRange('all')
                  setSortBy('newest')
                }}
                className="btn-secondary"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Marketplace