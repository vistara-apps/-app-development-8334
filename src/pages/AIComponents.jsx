import React, { useState } from 'react'
import { Plus, Bot, Search, Play, Eye, Trash2 } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import AIAgentConfigForm from '../components/ui/AIAgentConfigForm'
import DeploymentStatusIndicator from '../components/ui/DeploymentStatusIndicator'

export default function AIComponents() {
  const { aiComponents, microservices, deployAIComponent } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedComponent, setSelectedComponent] = useState(null)

  const filteredComponents = aiComponents.filter(component =>
    component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    component.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDeploy = async (componentId) => {
    try {
      await deployAIComponent(componentId)
    } catch (error) {
      console.error('Error deploying component:', error)
    }
  }

  const getServiceName = (serviceId) => {
    const service = microservices.find(s => s.id === serviceId)
    return service?.name || 'Unknown Service'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-primary">AI Components</h1>
          <p className="text-muted-foreground mt-2">
            Build and manage containerized AI agents for your microservices
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Create Component
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search AI components..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* Create Component Form */}
      {showForm && (
        <div className="animate-slide-up">
          <AIAgentConfigForm
            variant="modelSelection"
            onSubmit={() => setShowForm(false)}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      {/* Components Grid */}
      {filteredComponents.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredComponents.map((component) => (
            <div key={component.id} className="card animate-fade-in">
              <div className="card-header">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                      <Bot className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{component.name}</h3>
                      <p className="text-sm text-muted-foreground">{component.ai_model}</p>
                    </div>
                  </div>
                  <DeploymentStatusIndicator status={component.deployment_status} />
                </div>
              </div>
              
              <div className="card-content">
                <p className="text-muted-foreground mb-4">{component.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Service:</span>
                    <span className="font-medium">{getServiceName(component.microservice_id)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Version:</span>
                    <span className="font-medium">{component.version}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Created:</span>
                    <span className="font-medium">
                      {new Date(component.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {component.deployment_status === 'pending' && (
                    <button
                      onClick={() => handleDeploy(component.id)}
                      className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                    >
                      <Play className="h-4 w-4" />
                      Deploy
                    </button>
                  )}
                  
                  {component.deployment_status === 'deployed' && (
                    <button className="btn btn-outline flex-1 flex items-center justify-center gap-2">
                      <Eye className="h-4 w-4" />
                      Monitor
                    </button>
                  )}
                  
                  <button className="btn btn-outline p-2">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Bot className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
          {searchTerm ? (
            <div>
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                No components found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms
              </p>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                No AI components created
              </h3>
              <p className="text-muted-foreground mb-6">
                Create your first AI component to augment your microservices
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="btn btn-primary"
              >
                Create Your First Component
              </button>
            </div>
          )}
        </div>
      )}

      {/* Component Details Modal */}
      {selectedComponent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="card max-w-2xl w-full mx-4">
            <div className="card-header">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{selectedComponent.name}</h3>
                <button
                  onClick={() => setSelectedComponent(null)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="card-content">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-muted-foreground">{selectedComponent.description}</p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">API Specification</h4>
                  <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto">
                    {selectedComponent.api_spec || 'No API spec available'}
                  </pre>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Container Image</h4>
                  <code className="bg-muted px-2 py-1 rounded text-sm">
                    {selectedComponent.container_image_url || 'Not built yet'}
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}