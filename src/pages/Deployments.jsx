import React, { useState } from 'react'
import { Cloud, Search, RefreshCw, ExternalLink, FileText } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import DeploymentStatusIndicator from '../components/ui/DeploymentStatusIndicator'

export default function Deployments() {
  const { deployments, aiComponents } = useApp()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredDeployments = deployments.filter(deployment => {
    const component = aiComponents.find(c => c.id === deployment.ai_component_id)
    return component?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false
  })

  const getComponentName = (componentId) => {
    const component = aiComponents.find(c => c.id === componentId)
    return component?.name || 'Unknown Component'
  }

  const getComponentModel = (componentId) => {
    const component = aiComponents.find(c => c.id === componentId)
    return component?.ai_model || 'Unknown Model'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-primary">Deployments</h1>
          <p className="text-muted-foreground mt-2">
            Monitor and manage your AI component deployments on Google Cloud
          </p>
        </div>
        <button className="btn btn-outline flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search deployments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* Deployments List */}
      {filteredDeployments.length > 0 ? (
        <div className="space-y-4">
          {filteredDeployments.map((deployment) => (
            <div key={deployment.id} className="card animate-fade-in">
              <div className="card-content">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                      <Cloud className="h-6 w-6 text-accent" />
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-primary">
                        {getComponentName(deployment.ai_component_id)}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {getComponentModel(deployment.ai_component_id)} • 
                        Deployed {new Date(deployment.deployed_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <DeploymentStatusIndicator 
                      status={deployment.status}
                      variant={deployment.status}
                    />
                    
                    <div className="flex items-center gap-2">
                      <button className="btn btn-outline btn-sm flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Logs
                      </button>
                      <button className="btn btn-outline btn-sm flex items-center gap-2">
                        <ExternalLink className="h-4 w-4" />
                        Console
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Resource Usage */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">CPU Usage</span>
                      <span className="text-sm font-medium">{deployment.resource_usage?.cpu || 'N/A'}</span>
                    </div>
                    <div className="mt-2 h-2 bg-muted rounded-full">
                      <div className="h-2 bg-accent rounded-full" style={{ width: '45%' }} />
                    </div>
                  </div>
                  
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Memory</span>
                      <span className="text-sm font-medium">{deployment.resource_usage?.memory || 'N/A'}</span>
                    </div>
                    <div className="mt-2 h-2 bg-muted rounded-full">
                      <div className="h-2 bg-success rounded-full" style={{ width: '32%' }} />
                    </div>
                  </div>
                  
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Requests/min</span>
                      <span className="text-sm font-medium">24</span>
                    </div>
                    <div className="mt-2 h-2 bg-muted rounded-full">
                      <div className="h-2 bg-warning rounded-full" style={{ width: '68%' }} />
                    </div>
                  </div>
                </div>
                
                {/* Deployment Logs */}
                {deployment.logs && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-foreground mb-2">Latest Logs</h4>
                    <div className="bg-primary/5 p-3 rounded-md">
                      <code className="text-sm text-muted-foreground">{deployment.logs}</code>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Cloud className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
          {searchTerm ? (
            <div>
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                No deployments found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms
              </p>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                No deployments yet
              </h3>
              <p className="text-muted-foreground mb-6">
                Deploy your first AI component to see it here
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}