import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  creators: [
    {
      creatorId: '1',
      userId: '1',
      displayName: 'Alex Chen',
      bio: 'Digital artist and content creator specializing in AI-generated artwork and tutorials.',
      profilePictureUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      socialLinks: { twitter: '@alexchen', instagram: '@alexchenart' },
      paymentDetails: { connected: true },
      subscriptionPlan: 'pro'
    },
    {
      creatorId: '2',
      userId: '2',
      displayName: 'Maya Rodriguez',
      bio: 'Music producer and sound designer creating ambient soundscapes and beats.',
      profilePictureUrl: 'https://images.unsplash.com/photo-1494790108755-2616c19c9050?w=150&h=150&fit=crop&crop=face',
      socialLinks: { spotify: 'mayabeats', soundcloud: 'mayarodriguez' },
      paymentDetails: { connected: true },
      subscriptionPlan: 'premium'
    }
  ],
  contentItems: [
    {
      contentId: '1',
      creatorId: '1',
      title: 'Cyberpunk City Collection',
      description: 'A collection of 10 high-resolution cyberpunk cityscapes perfect for backgrounds and digital art projects.',
      fileUrl: 'content/cyberpunk-collection.zip',
      thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
      type: 'image',
      price: 29.99,
      licenseTerms: 'Commercial use allowed',
      creationDate: '2024-01-15',
      totalSales: 156,
      revenueShareSettings: { enabled: false }
    },
    {
      contentId: '2',
      creatorId: '2',
      title: 'Ambient Forest Sounds',
      description: 'High-quality field recordings from ancient forests, perfect for meditation and focus.',
      fileUrl: 'content/forest-sounds.wav',
      thumbnailUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
      type: 'audio',
      price: 19.99,
      licenseTerms: 'Personal and commercial use',
      creationDate: '2024-01-10',
      totalSales: 89,
      revenueShareSettings: { enabled: false }
    }
  ],
  collaborations: [],
  transactions: [],
  currentUser: {
    id: '1',
    name: 'Alex Chen',
    email: 'alex@example.com',
    isCreator: true,
    creatorId: '1'
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'ADD_CONTENT':
      return { 
        ...state, 
        contentItems: [...state.contentItems, action.payload] 
      }
    case 'UPDATE_CONTENT':
      return {
        ...state,
        contentItems: state.contentItems.map(item =>
          item.contentId === action.payload.contentId ? action.payload : item
        )
      }
    case 'ADD_COLLABORATION':
      return {
        ...state,
        collaborations: [...state.collaborations, action.payload]
      }
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [...state.transactions, action.payload]
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}