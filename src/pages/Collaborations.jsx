import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Plus, Users, MessageSquare, Calendar, DollarSign } from 'lucide-react'
import CollaborationCard from '../components/CollaborationCard'
import CreateCollaboration from '../components/CreateCollaboration'

function Collaborations() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('active')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const tabs = [
    { id: 'active', label: 'Active Projects', count: 3 },
    { id: 'pending', label: 'Pending Invites', count: 2 },
    { id: 'completed', label: 'Completed', count: 7 },
    { id: 'templates', label: 'Templates', count: 5 }
  ]

  // Mock collaboration data
  const mockCollaborations = {
    active: [
      {
        id: '1',
        title: 'Cyberpunk Music Video',
        description: 'Combining Alex\'s visual art with Maya\'s ambient sounds for an immersive experience.',
        creators: [
          { 
            id: '1', 
            name: 'Alex Chen', 
            role: 'Visual Artist',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
            contribution: 60
          },
          { 
            id: '2', 
            name: 'Maya Rodriguez', 
            role: 'Sound Designer',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616c19c9050?w=150&h=150&fit=crop&crop=face',
            contribution: 40
          }
        ],
        status: 'In Progress',
        progress: 75,
        estimatedRevenue: '$450',
        deadline: '2024-02-15',
        lastActivity: '2 hours ago'
      },
      {
        id: '2',
        title: 'Digital Art Tutorial Series',
        description: 'Educational content covering advanced digital painting techniques.',
        creators: [
          { 
            id: '1', 
            name: 'Alex Chen', 
            role: 'Lead Instructor',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
            contribution: 70
          },
          { 
            id: '3', 
            name: 'Sam Wilson', 
            role: 'Video Editor',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
            contribution: 30
          }
        ],
        status: 'Review Phase',
        progress: 90,
        estimatedRevenue: '$1,200',
        deadline: '2024-02-20',
        lastActivity: '1 day ago'
      }
    ],
    pending: [
      {
        id: '3',
        title: 'Meditation App Soundscape',
        description: 'Creating calming audio experiences for a new meditation platform.',
        creators: [
          { 
            id: '2', 
            name: 'Maya Rodriguez', 
            role: 'Lead Sound Designer',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616c19c9050?w=150&h=150&fit=crop&crop=face',
            contribution: 50
          },
          { 
            id: '4', 
            name: 'Emma Davis', 
            role: 'Voice Artist',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
            contribution: 50
          }
        ],
        status: 'Pending Approval',
        progress: 0,
        estimatedRevenue: '$800',
        deadline: '2024-03-01',
        lastActivity: '3 days ago'
      }
    ],
    completed: [],
    templates: []
  }

  const getCurrentCollaborations = () => {
    return mockCollaborations[activeTab] || []
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text">Collaborations</h1>
          <p className="text-muted mt-2">
            Work together with other creators and share the success.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary inline-flex items-center w-fit"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Collaboration
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-text hover:border-gray-300'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-primary/10 text-primary'
                    : 'bg-gray-100 text-muted'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {getCurrentCollaborations().length > 0 ? (
          <div className="grid gap-6">
            {getCurrentCollaborations().map((collaboration) => (
              <CollaborationCard 
                key={collaboration.id} 
                collaboration={collaboration} 
              />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="space-y-4">
              <Users className="h-12 w-12 text-gray-400 mx-auto" />
              <div>
                <h3 className="text-lg font-medium text-text">
                  {activeTab === 'active' && 'No active collaborations'}
                  {activeTab === 'pending' && 'No pending invites'}
                  {activeTab === 'completed' && 'No completed projects yet'}
                  {activeTab === 'templates' && 'No collaboration templates'}
                </h3>
                <p className="text-muted">
                  {activeTab === 'active' && 'Start a new collaboration to work with other creators.'}
                  {activeTab === 'pending' && 'Check back later for new collaboration invites.'}
                  {activeTab === 'completed' && 'Complete your first collaboration to see it here.'}
                  {activeTab === 'templates' && 'Create templates to streamline future collaborations.'}
                </p>
              </div>
              {(activeTab === 'active' || activeTab === 'templates') && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="btn-primary inline-flex items-center"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  {activeTab === 'active' ? 'Start Collaboration' : 'Create Template'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Create Collaboration Modal */}
      {showCreateModal && (
        <CreateCollaboration 
          onClose={() => setShowCreateModal(false)}
          onCreated={(collaboration) => {
            // Handle collaboration creation
            console.log('Created collaboration:', collaboration)
            setShowCreateModal(false)
          }}
        />
      )}
    </div>
  )
}

export default Collaborations