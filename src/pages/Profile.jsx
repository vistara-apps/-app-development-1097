import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  User, 
  Mail, 
  Calendar, 
  Edit3, 
  Camera, 
  ExternalLink,
  Crown,
  Settings,
  CreditCard,
  Bell
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Profile() {
  const { state, getCurrentCreator } = useApp()
  const [activeTab, setActiveTab] = useState('profile')
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    name: state.user?.name || '',
    email: state.user?.email || '',
    bio: '',
    socialLinks: {
      twitter: '',
      instagram: '',
      youtube: ''
    }
  })

  const currentCreator = getCurrentCreator()

  if (!state.user) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold text-text mb-4">Profile</h1>
        <p className="text-muted mb-8">Please sign in to view your profile</p>
        <button className="btn-primary">Sign In</button>
      </div>
    )
  }

  const subscriptionPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['5 content uploads', 'Basic analytics', 'Community support'],
      current: state.user.subscriptionPlan === 'free'
    },
    {
      name: 'Pro',
      price: '$29',
      period: 'month',
      features: ['Unlimited uploads', 'Advanced analytics', 'AI pricing', 'Priority support'],
      current: state.user.subscriptionPlan === 'pro'
    },
    {
      name: 'Premium',
      price: '$99',
      period: 'month',
      features: ['Everything in Pro', 'White-label storefront', 'Advanced collaboration tools', 'Dedicated support'],
      current: state.user.subscriptionPlan === 'premium'
    }
  ]

  const handleSaveProfile = (e) => {
    e.preventDefault()
    // In a real app, this would update the user profile
    setIsEditing(false)
  }

  return (
    <div className="container py-8 max-w-4xl">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center space-x-6">
          <div className="relative">
            <img 
              src={state.user.avatar}
              alt={state.user.name}
              className="w-24 h-24 rounded-full"
            />
            <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-text">{state.user.name}</h1>
            <p className="text-muted">{state.user.email}</p>
            <div className="flex items-center space-x-2 mt-2">
              <Crown className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent capitalize">
                {state.user.subscriptionPlan} Plan
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {[
              { id: 'profile', name: 'Profile', icon: User },
              { id: 'subscription', name: 'Subscription', icon: Crown },
              { id: 'settings', name: 'Settings', icon: Settings }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted hover:text-text hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* Creator Stats */}
            {currentCreator && (
              <div className="card">
                <h2 className="text-xl font-semibold text-text mb-4">Creator Dashboard</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-text">{currentCreator.totalSales}</div>
                    <div className="text-muted text-sm">Total Sales</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-text">${currentCreator.totalEarnings.toLocaleString()}</div>
                    <div className="text-muted text-sm">Total Earnings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-text">4.8</div>
                    <div className="text-muted text-sm">Avg Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-text">156</div>
                    <div className="text-muted text-sm">Followers</div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <Link to="/dashboard" className="btn-primary">
                    Go to Dashboard
                  </Link>
                </div>
              </div>
            )}

            {/* Profile Information */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text mb-4">Profile Information</h2>
              
              {!isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text mb-1">Name</label>
                      <div className="text-muted">{state.user.name}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text mb-1">Email</label>
                      <div className="text-muted">{state.user.email}</div>
                    </div>
                  </div>
                  
                  {currentCreator && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-text mb-1">Bio</label>
                        <div className="text-muted">{currentCreator.bio}</div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text mb-1">Social Links</label>
                        <div className="flex items-center space-x-4">
                          {Object.entries(currentCreator.socialLinks || {}).map(([platform, handle]) => (
                            <a
                              key={platform}
                              href={`https://${platform}.com/${handle.replace('@', '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:text-primary/80 inline-flex items-center space-x-1"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span className="text-sm">{handle}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">Name</label>
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">Email</label>
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                        className="input"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Bio</label>
                    <textarea
                      value={editForm.bio}
                      onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                      placeholder="Tell others about yourself"
                      rows={3}
                      className="textarea"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Social Links</label>
                    <div className="space-y-2">
                      {Object.keys(editForm.socialLinks).map((platform) => (
                        <div key={platform} className="flex items-center space-x-2">
                          <label className="w-20 text-sm text-muted capitalize">{platform}</label>
                          <input
                            type="text"
                            value={editForm.socialLinks[platform]}
                            onChange={(e) => setEditForm(prev => ({
                              ...prev,
                              socialLinks: { ...prev.socialLinks, [platform]: e.target.value }
                            }))}
                            placeholder={`@your${platform}handle`}
                            className="input flex-1"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button type="submit" className="btn-primary">Save Changes</button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {activeTab === 'subscription' && (
          <div className="space-y-6">
            {/* Current Plan */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text mb-4">Current Plan</h2>
              <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div>
                  <h3 className="font-semibold text-text capitalize">{state.user.subscriptionPlan} Plan</h3>
                  <p className="text-muted text-sm">
                    {state.user.subscriptionPlan === 'free' 
                      ? 'Free forever' 
                      : `Next billing: January 15, 2024`
                    }
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">
                    {subscriptionPlans.find(p => p.current)?.price}
                    {state.user.subscriptionPlan !== 'free' && (
                      <span className="text-sm font-normal text-muted">/month</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Available Plans */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text mb-4">Upgrade Your Plan</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {subscriptionPlans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`border rounded-lg p-6 ${
                      plan.current 
                        ? 'border-primary bg-primary/5' 
                        : 'border-gray-200 hover:border-gray-300'
                    } transition-colors`}
                  >
                    <h3 className="text-lg font-semibold text-text mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-text">{plan.price}</span>
                      {plan.period !== 'forever' && (
                        <span className="text-muted">/{plan.period}</span>
                      )}
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="text-sm text-muted flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      disabled={plan.current}
                      className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                        plan.current
                          ? 'bg-gray-100 text-muted cursor-not-allowed'
                          : 'bg-primary text-white hover:bg-primary/90'
                      }`}
                    >
                      {plan.current ? 'Current Plan' : 'Upgrade'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Billing History */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text mb-4">Billing History</h2>
              <div className="space-y-3">
                {[
                  { date: 'Dec 15, 2023', amount: '$29.00', status: 'Paid', plan: 'Pro Plan' },
                  { date: 'Nov 15, 2023', amount: '$29.00', status: 'Paid', plan: 'Pro Plan' },
                  { date: 'Oct 15, 2023', amount: '$29.00', status: 'Paid', plan: 'Pro Plan' }
                ].map((invoice, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
                    <div>
                      <div className="font-medium text-text">{invoice.plan}</div>
                      <div className="text-sm text-muted">{invoice.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-text">{invoice.amount}</div>
                      <div className="text-sm text-green-600">{invoice.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* Account Settings */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text mb-4">Account Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <h3 className="font-medium text-text">Email Notifications</h3>
                    <p className="text-sm text-muted">Receive updates about your account and content</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-primary border-gray-300 rounded" />
                </div>
                
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <h3 className="font-medium text-text">Marketing Emails</h3>
                    <p className="text-sm text-muted">Receive tips and promotions</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4 text-primary border-gray-300 rounded" />
                </div>
                
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <h3 className="font-medium text-text">Two-Factor Authentication</h3>
                    <p className="text-sm text-muted">Add an extra layer of security</p>
                  </div>
                  <button className="btn-secondary text-sm">Enable</button>
                </div>
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text mb-4">Privacy Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <h3 className="font-medium text-text">Profile Visibility</h3>
                    <p className="text-sm text-muted">Make your profile visible to other users</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-primary border-gray-300 rounded" />
                </div>
                
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <h3 className="font-medium text-text">Show Earnings</h3>
                    <p className="text-sm text-muted">Display your earnings on your public profile</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4 text-primary border-gray-300 rounded" />
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="card border-red-200">
              <h2 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3">
                  <div>
                    <h3 className="font-medium text-text">Delete Account</h3>
                    <p className="text-sm text-muted">Permanently delete your account and all data</p>
                  </div>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}