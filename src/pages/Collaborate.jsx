import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Users, Clock, CheckCircle, AlertCircle, MessageSquare } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Collaborate() {
  const { state, dispatch } = useApp()
  const [activeTab, setActiveTab] = useState('active')
  const [showNewCollabForm, setShowNewCollabForm] = useState(false)
  const [newCollab, setNewCollab] = useState({
    title: '',
    description: '',
    type: 'remix',
    collaborators: [],
    revenueSplit: {}
  })

  // Mock collaboration data
  const collaborations = [
    {
      collaborationId: 'collab-1',
      title: 'AI Art Tutorial Series',
      description: 'Collaborative course combining art techniques with AI tools',
      status: 'active',
      creatorIds: ['creator-1', 'creator-2'],
      revenueSplit: { 'creator-1': 60, 'creator-2': 40 },
      progress: 75,
      lastActivity: '2 hours ago',
      estimatedEarnings: '$450'
    },
    {
      collaborationId: 'collab-2',
      title: 'Cyberpunk Music Pack',
      description: 'Electronic music tracks for cyberpunk-themed content',
      status: 'pending',
      creatorIds: ['creator-1'],
      invitedCreators: ['creator-3'],
      revenueSplit: { 'creator-1': 50, 'creator-3': 50 },
      progress: 0,
      lastActivity: '1 day ago',
      estimatedEarnings: '$0'
    },
    {
      collaborationId: 'collab-3',
      title: 'Design System Bundle',
      description: 'Complete UI/UX design system with components',
      status: 'completed',
      creatorIds: ['creator-1', 'creator-2'],
      revenueSplit: { 'creator-1': 70, 'creator-2': 30 },
      progress: 100,
      lastActivity: '1 week ago',
      estimatedEarnings: '$1,240',
      totalEarnings: '$1,240'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'completed': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return Clock
      case 'pending': return AlertCircle
      case 'completed': return CheckCircle
      default: return AlertCircle
    }
  }

  const handleCreateCollaboration = (e) => {
    e.preventDefault()
    
    const collaboration = {
      collaborationId: `collab-${Date.now()}`,
      title: newCollab.title,
      description: newCollab.description,
      status: 'active',
      creatorIds: [state.creators.find(c => c.userId === state.user?.id)?.creatorId || 'creator-1'],
      revenueSplit: { 'creator-1': 100 },
      progress: 0,
      lastActivity: 'Just now',
      estimatedEarnings: '$0'
    }

    dispatch({ type: 'ADD_COLLABORATION', payload: collaboration })
    setShowNewCollabForm(false)
    setNewCollab({ title: '', description: '', type: 'remix', collaborators: [], revenueSplit: {} })
  }

  const filteredCollaborations = collaborations.filter(collab => {
    if (activeTab === 'all') return true
    return collab.status === activeTab
  })

  if (!state.user) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold text-text mb-4">Collaboration Hub</h1>
        <p className="text-muted mb-8">Please sign in to access collaboration features</p>
        <button className="btn-primary">Sign In</button>
      </div>
    )
  }

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Collaboration Hub</h1>
          <p className="text-muted">Work together, earn together</p>
        </div>
        <button
          onClick={() => setShowNewCollabForm(true)}
          className="btn-primary inline-flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Collaboration</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-text">3</div>
          <div className="text-muted text-sm">Active Projects</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-text">$1,690</div>
          <div className="text-muted text-sm">Total Earnings</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-text">8</div>
          <div className="text-muted text-sm">Collaborators</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-text">12</div>
          <div className="text-muted text-sm">Completed</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'active', name: 'Active', count: 1 },
            { id: 'pending', name: 'Pending', count: 1 },
            { id: 'completed', name: 'Completed', count: 1 },
            { id: 'all', name: 'All', count: 3 }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-text hover:border-gray-300'
              }`}
            >
              {tab.name} ({tab.count})
            </button>
          ))}
        </nav>
      </div>

      {/* Collaboration List */}
      <div className="space-y-4">
        {filteredCollaborations.map((collab) => {
          const StatusIcon = getStatusIcon(collab.status)
          
          return (
            <div key={collab.collaborationId} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-text">{collab.title}</h3>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(collab.status)}`}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {collab.status.charAt(0).toUpperCase() + collab.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-muted mb-3">{collab.description}</p>
                  
                  {/* Collaborators */}
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-muted" />
                      <span className="text-muted">
                        {collab.creatorIds.length} collaborator{collab.creatorIds.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted" />
                      <span className="text-muted">{collab.lastActivity}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right space-y-2">
                  <div className="text-lg font-bold text-primary">
                    {collab.status === 'completed' ? collab.totalEarnings : collab.estimatedEarnings}
                  </div>
                  <div className="text-xs text-muted">
                    {collab.status === 'completed' ? 'Total Earned' : 'Estimated'}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              {collab.status !== 'pending' && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-muted">Progress</span>
                    <span className="font-medium text-text">{collab.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${collab.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Revenue Split */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted">Revenue Split:</div>
                  <div className="flex items-center space-x-4 text-sm">
                    {Object.entries(collab.revenueSplit).map(([creatorId, percentage]) => {
                      const creator = state.creators.find(c => c.creatorId === creatorId)
                      return (
                        <div key={creatorId} className="flex items-center space-x-1">
                          {creator && (
                            <img 
                              src={creator.profilePictureUrl}
                              alt={creator.displayName}
                              className="w-6 h-6 rounded-full"
                            />
                          )}
                          <span className="font-medium">{percentage}%</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <button className="text-sm text-primary hover:text-primary/80 font-medium">
                    View Details
                  </button>
                  <button className="text-sm text-muted hover:text-text inline-flex items-center space-x-1">
                    <MessageSquare className="w-3 h-3" />
                    <span>Messages</span>
                  </button>
                </div>
                
                {collab.status === 'pending' && (
                  <div className="flex items-center space-x-2">
                    <button className="btn-secondary text-sm px-3 py-1">Decline</button>
                    <button className="btn-primary text-sm px-3 py-1">Accept</button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty State */}
      {filteredCollaborations.length === 0 && (
        <div className="text-center py-20">
          <Users className="w-16 h-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">No collaborations found</h3>
          <p className="text-muted mb-6">Start collaborating with other creators to unlock new opportunities</p>
          <button
            onClick={() => setShowNewCollabForm(true)}
            className="btn-primary"
          >
            Start Your First Collaboration
          </button>
        </div>
      )}

      {/* New Collaboration Modal */}
      {showNewCollabForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-text mb-6">Start New Collaboration</h2>
            
            <form onSubmit={handleCreateCollaboration} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Project Title</label>
                <input
                  type="text"
                  value={newCollab.title}
                  onChange={(e) => setNewCollab(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter collaboration title"
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Description</label>
                <textarea
                  value={newCollab.description}
                  onChange={(e) => setNewCollab(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your collaboration project"
                  rows={3}
                  className="textarea"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Collaboration Type</label>
                <select
                  value={newCollab.type}
                  onChange={(e) => setNewCollab(prev => ({ ...prev, type: e.target.value }))}
                  className="input"
                >
                  <option value="remix">Remix Existing Content</option>
                  <option value="original">Create New Content</option>
                  <option value="series">Content Series</option>
                  <option value="bundle">Bundle Creation</option>
                </select>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewCollabForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Collaboration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}