import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  creators: [],
  contentItems: [],
  collaborations: [],
  transactions: [],
  isLoading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_CREATORS':
      return { ...state, creators: action.payload }
    case 'ADD_CREATOR':
      return { ...state, creators: [...state.creators, action.payload] }
    case 'SET_CONTENT_ITEMS':
      return { ...state, contentItems: action.payload }
    case 'ADD_CONTENT_ITEM':
      return { ...state, contentItems: [...state.contentItems, action.payload] }
    case 'SET_COLLABORATIONS':
      return { ...state, collaborations: action.payload }
    case 'ADD_COLLABORATION':
      return { ...state, collaborations: [...state.collaborations, action.payload] }
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [...state.transactions, action.payload] }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Initialize mock data
  useEffect(() => {
    const mockUser = {
      id: 'user-1',
      email: 'creator@example.com',
      name: 'Alex Creator',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      subscriptionPlan: 'pro'
    }

    const mockCreators = [
      {
        creatorId: 'creator-1',
        userId: 'user-1',
        displayName: 'Alex Creator',
        bio: 'Digital artist and content creator specializing in AI-generated artwork and tutorials.',
        profilePictureUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        socialLinks: {
          twitter: '@alexcreator',
          instagram: '@alexcreator',
          youtube: '@alexcreator'
        },
        totalSales: 15420,
        totalEarnings: 12336
      },
      {
        creatorId: 'creator-2',
        userId: 'user-2',
        displayName: 'Maya Designer',
        bio: 'UI/UX designer creating premium design assets and courses.',
        profilePictureUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        socialLinks: {
          dribbble: '@mayadesigner',
          behance: '@mayadesigner'
        },
        totalSales: 8920,
        totalEarnings: 7136
      }
    ]

    const mockContentItems = [
      {
        contentId: 'content-1',
        creatorId: 'creator-1',
        title: 'AI Art Masterclass Bundle',
        description: 'Complete course on creating stunning AI artwork with advanced techniques.',
        fileUrl: 'https://example.com/content/ai-art-course.zip',
        thumbnailUrl: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop',
        type: 'course',
        price: 49.99,
        licenseTerms: 'Personal use only',
        creationDate: '2024-01-15',
        totalSales: 156,
        tags: ['AI', 'Art', 'Tutorial', 'Digital'],
        rating: 4.8,
        reviews: 42
      },
      {
        contentId: 'content-2',
        creatorId: 'creator-2',
        title: 'Premium UI Kit Collection',
        description: 'Modern, clean UI components for web and mobile applications.',
        fileUrl: 'https://example.com/content/ui-kit.sketch',
        thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
        type: 'design',
        price: 29.99,
        licenseTerms: 'Commercial use allowed',
        creationDate: '2024-01-20',
        totalSales: 89,
        tags: ['UI', 'Design', 'Kit', 'Components'],
        rating: 4.9,
        reviews: 23
      },
      {
        contentId: 'content-3',
        creatorId: 'creator-1',
        title: 'Cyberpunk Art Pack',
        description: 'High-quality cyberpunk-themed digital artworks and textures.',
        fileUrl: 'https://example.com/content/cyberpunk-pack.zip',
        thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
        type: 'artwork',
        price: 19.99,
        licenseTerms: 'Personal and commercial use',
        creationDate: '2024-02-01',
        totalSales: 234,
        tags: ['Cyberpunk', 'Art', 'Digital', 'Futuristic'],
        rating: 4.7,
        reviews: 67
      }
    ]

    dispatch({ type: 'SET_USER', payload: mockUser })
    dispatch({ type: 'SET_CREATORS', payload: mockCreators })
    dispatch({ type: 'SET_CONTENT_ITEMS', payload: mockContentItems })
  }, [])

  const value = {
    state,
    dispatch,
    // Helper functions
    getCurrentCreator: () => {
      return state.creators.find(c => c.userId === state.user?.id)
    },
    getCreatorContent: (creatorId) => {
      return state.contentItems.filter(item => item.creatorId === creatorId)
    },
    getContentById: (contentId) => {
      return state.contentItems.find(item => item.contentId === contentId)
    }
  }

  return (
    <AppContext.Provider value={value}>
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