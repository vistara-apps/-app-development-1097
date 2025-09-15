import React from 'react'
import { Calendar, DollarSign, MessageSquare, MoreHorizontal, Users } from 'lucide-react'
import { formatPrice } from '../utils/format'

function CollaborationCard({ collaboration }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress':
        return 'bg-blue-100 text-blue-800'
      case 'Review Phase':
        return 'bg-yellow-100 text-yellow-800'
      case 'Pending Approval':
        return 'bg-orange-100 text-orange-800'
      case 'Completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="card space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-2">
          <div className="flex items-center space-x-3">
            <h3 className="text-xl font-semibold text-text">{collaboration.title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(collaboration.status)}`}>
              {collaboration.status}
            </span>
          </div>
          <p className="text-muted">{collaboration.description}</p>
        </div>
        <button className="p-2 text-muted hover:text-text">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* Creators */}
      <div className="space-y-3">
        <h4 className="font-medium text-text flex items-center">
          <Users className="h-4 w-4 mr-2" />
          Collaborators
        </h4>
        <div className="space-y-2">
          {collaboration.creators.map((creator) => (
            <div key={creator.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <p className="font-medium text-text">{creator.name}</p>
                  <p className="text-sm text-muted">{creator.role}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-text">{creator.contribution}%</p>
                <p className="text-xs text-muted">Revenue share</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress */}
      {collaboration.progress > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-text">Progress</span>
            <span className="text-sm text-muted">{collaboration.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${collaboration.progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-6 text-sm text-muted">
          <div className="flex items-center space-x-1">
            <DollarSign className="h-4 w-4" />
            <span>{collaboration.estimatedRevenue} estimated</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>Due {new Date(collaboration.deadline).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-muted">Last activity: {collaboration.lastActivity}</span>
          <button className="btn-secondary text-sm px-4 py-2 inline-flex items-center">
            <MessageSquare className="h-4 w-4 mr-1" />
            Chat
          </button>
        </div>
      </div>
    </div>
  )
}

export default CollaborationCard