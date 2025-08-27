import React, { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  Cloud, 
  Key, 
  CreditCard, 
  Bell,
  Save,
  Eye,
  EyeOff
} from 'lucide-react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general')
  const [showApiKey, setShowApiKey] = useState(false)
  const [settings, setSettings] = useState({
    // General Settings
    projectName: 'My AI Project',
    defaultRegion: 'us-central1',
    
    // API Keys
    openaiApiKey: 'sk-...',
    gcpServiceAccount: '',
    
    // Billing
    subscriptionTier: 'pro',
    billingEmail: 'demo@example.com',
    
    // Notifications
    emailNotifications: true,
    deploymentAlerts: true,
    costAlerts: true,
    costThreshold: 100
  })

  const tabs = [
    { id: 'general', name: 'General', icon: SettingsIcon },
    { id: 'cloud', name: 'Cloud Config', icon: Cloud },
    { id: 'api-keys', name: 'API Keys', icon: Key },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'notifications', name: 'Notifications', icon: Bell },
  ]

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    // In a real app, this would save to backend
    console.log('Saving settings:', settings)
  }

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Project Configuration</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Project Name
            </label>
            <input
              type="text"
              value={settings.projectName}
              onChange={(e) => handleSettingChange('projectName', e.target.value)}
              className="input max-w-md"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Default GCP Region
            </label>
            <select
              value={settings.defaultRegion}
              onChange={(e) => handleSettingChange('defaultRegion', e.target.value)}
              className="input max-w-md"
            >
              <option value="us-central1">us-central1 (Iowa)</option>
              <option value="us-east1">us-east1 (South Carolina)</option>
              <option value="us-west1">us-west1 (Oregon)</option>
              <option value="europe-west1">europe-west1 (Belgium)</option>
              <option value="asia-southeast1">asia-southeast1 (Singapore)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCloudSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Google Cloud Platform</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              GCP Project ID
            </label>
            <input
              type="text"
              placeholder="your-gcp-project-id"
              className="input max-w-md"
            />
            <p className="text-sm text-muted-foreground mt-1">
              The Google Cloud Project where your AI components will be deployed
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Service Account Key (JSON)
            </label>
            <textarea
              placeholder="Paste your GCP service account key JSON here..."
              className="input min-h-[120px] max-w-2xl font-mono text-sm"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Service account should have GKE Admin and Cloud Run Admin permissions
            </p>
          </div>
        </div>
      </div>
      
      <div className="border-t border-border pt-6">
        <h4 className="font-medium mb-3">Container Registry</h4>
        <div className="space-y-3">
          <div>
            <label className="flex items-center gap-2">
              <input type="radio" name="registry" defaultChecked />
              <span>Google Container Registry (gcr.io)</span>
            </label>
          </div>
          <div>
            <label className="flex items-center gap-2">
              <input type="radio" name="registry" />
              <span>Artifact Registry</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )

  const renderApiKeysSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">API Configuration</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              OpenAI API Key
            </label>
            <div className="relative max-w-md">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={settings.openaiApiKey}
                onChange={(e) => handleSettingChange('openaiApiKey', e.target.value)}
                className="input pr-10"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Required for GPT models and API contract generation
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Gemini API Key (Optional)
            </label>
            <input
              type="password"
              placeholder="Enter your Gemini API key"
              className="input max-w-md"
            />
            <p className="text-sm text-muted-foreground mt-1">
              For using Gemini models in your AI components
            </p>
          </div>
        </div>
      </div>
      
      <div className="border-t border-border pt-6">
        <h4 className="font-medium mb-3">Rate Limiting</h4>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Max API Calls per Minute
            </label>
            <input
              type="number"
              defaultValue="60"
              className="input max-w-32"
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderBillingSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Subscription</h3>
        <div className="card max-w-md">
          <div className="card-content">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold">Pro Plan</h4>
                <p className="text-sm text-muted-foreground">5 AI-augmented services</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-semibold">$99</div>
                <div className="text-sm text-muted-foreground">per month</div>
              </div>
            </div>
            <button className="btn btn-outline w-full">
              Manage Subscription
            </button>
          </div>
        </div>
      </div>
      
      <div className="border-t border-border pt-6">
        <h4 className="font-medium mb-3">Cost Management</h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Monthly Cost Alert Threshold
            </label>
            <div className="flex items-center gap-2 max-w-md">
              <span className="text-sm">$</span>
              <input
                type="number"
                value={settings.costThreshold}
                onChange={(e) => handleSettingChange('costThreshold', parseInt(e.target.value))}
                className="input flex-1"
              />
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Get notified when your monthly costs exceed this amount
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Email Notifications</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Deployment Notifications</div>
              <div className="text-sm text-muted-foreground">
                Get notified when deployments complete or fail
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.deploymentAlerts}
                onChange={(e) => handleSettingChange('deploymentAlerts', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Cost Alerts</div>
              <div className="text-sm text-muted-foreground">
                Get notified when costs exceed your threshold
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.costAlerts}
                onChange={(e) => handleSettingChange('costAlerts', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Weekly Reports</div>
              <div className="text-sm text-muted-foreground">
                Weekly summary of your AI component usage
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-primary">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Configure your AI Augmentor platform settings and integrations
        </p>
      </div>

      <div className="flex gap-8">
        {/* Settings Navigation */}
        <div className="w-64 shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-accent text-white'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <div className="card">
            <div className="card-content">
              {activeTab === 'general' && renderGeneralSettings()}
              {activeTab === 'cloud' && renderCloudSettings()}
              {activeTab === 'api-keys' && renderApiKeysSettings()}
              {activeTab === 'billing' && renderBillingSettings()}
              {activeTab === 'notifications' && renderNotificationSettings()}

              {/* Save Button */}
              <div className="border-t border-border pt-6 mt-6">
                <button
                  onClick={handleSave}
                  className="btn btn-primary flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}