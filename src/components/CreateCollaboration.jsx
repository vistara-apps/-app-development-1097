import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { X, Plus, User, DollarSign } from 'lucide-react'

function CreateCollaboration({ onClose, onCreated }) {
  const { state } = useApp()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'content',
    deadline: '',
    estimatedRevenue: '',
    collaborators: [{ id: state.currentUser.creatorId, contribution: 100 }]
  })

  const availableCreators = state.creators.filter(c => c.creatorId !== state.currentUser.creatorId)

  const addCollaborator = () => {
    setFormData(prev => ({
      ...prev,
      collaborators: [...prev.collaborators, { id: '', contribution: 0 }]
    }))
  }

  const removeCollaborator = (index) => {
    setFormData(prev => ({
      ...prev,
      collaborators: prev.collaborators.filter((_, i) => i !== index)
    }))
  }

  const updateCollaborator = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      collaborators: prev.collaborators.map((collab, i) => 
        i === index ? { ...collab, [field]: value } : collab
      )
    }))
  }

  const getTotalContribution = () => {
    return formData.collaborators.reduce((sum, collab) => sum + (Number(collab.contribution) || 0), 0)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (getTotalContribution() !== 100) {
      alert('Revenue shares must total 100%')
      return
    }
    
    const collaboration = {
      id: Date.now().toString(),
      ...formData,
      status: 'Active',
      progress: 0,
      createdAt: new Date().toISOString(),
      lastActivity: 'Just now'
    }
    
    onCreated(collaboration)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-text">Create New Collaboration</h2>
            <button onClick={onClose} className="p-2 text-muted hover:text-text">
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Project Details */}
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-text mb-2">
                Project Title *
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="input"
                placeholder="Enter collaboration title"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-text mb-2">
                Description *
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="input resize-none"
                placeholder="Describe the collaboration goals and deliverables"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="deadline" className="block text-sm font-medium text-text mb-2">
                  Deadline
                </label>
                <input
                  type="date"
                  id="deadline"
                  value={formData.deadline}
                  onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="estimatedRevenue" className="block text-sm font-medium text-text mb-2">
                  Estimated Revenue
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted">$</span>
                  <input
                    type="number"
                    id="estimatedRevenue"
                    value={formData.estimatedRevenue}
                    onChange={(e) => setFormData(prev => ({ ...prev, estimatedRevenue: e.target.value }))}
                    className="input pl-8"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Collaborators */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text">Collaborators & Revenue Split</h3>
              <button
                type="button"
                onClick={addCollaborator}
                className="btn-secondary text-sm px-3 py-2 inline-flex items-center"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Collaborator
              </button>
            </div>

            <div className="space-y-3">
              {formData.collaborators.map((collaborator, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <User className="h-5 w-5 text-muted" />
                  
                  <div className="flex-1">
                    {index === 0 ? (
                      <span className="font-medium text-text">
                        {state.creators.find(c => c.creatorId === state.currentUser.creatorId)?.displayName} (You)
                      </span>
                    ) : (
                      <select
                        value={collaborator.id}
                        onChange={(e) => updateCollaborator(index, 'id', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-md focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                        required
                      >
                        <option value="">Select a creator</option>
                        {availableCreators.map(creator => (
                          <option key={creator.creatorId} value={creator.creatorId}>
                            {creator.displayName}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={collaborator.contribution}
                      onChange={(e) => updateCollaborator(index, 'contribution', Number(e.target.value))}
                      className="w-20 px-2 py-1 border border-gray-200 rounded text-center"
                      min="0"
                      max="100"
                      required
                    />
                    <span className="text-muted">%</span>
                  </div>

                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => removeCollaborator(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Total Revenue Split:</span>
              <span className={`font-medium ${getTotalContribution() === 100 ? 'text-green-600' : 'text-red-600'}`}>
                {getTotalContribution()}%
              </span>
            </div>
            {getTotalContribution() !== 100 && (
              <p className="text-sm text-red-600">Revenue shares must total exactly 100%</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              disabled={!formData.title || !formData.description || getTotalContribution() !== 100}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Collaboration
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateCollaboration