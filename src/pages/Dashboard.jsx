import React from 'react'
import { 
  Server, 
  Bot, 
  Cloud, 
  TrendingUp, 
  Activity,
  Plus,
  ArrowRight
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const mockMetrics = [
  { time: '00:00', requests: 120, latency: 45 },
  { time: '04:00', requests: 80, latency: 42 },
  { time: '08:00', requests: 350, latency: 58 },
  { time: '12:00', requests: 480, latency: 72 },
  { time: '16:00', requests: 420, latency: 65 },
  { time: '20:00', requests: 280, latency: 50 },
]

export default function Dashboard() {
  const { microservices, aiComponents, deployments } = useApp()
  
  const stats = [
    {
      name: 'Active Services',
      value: microservices.length,
      icon: Server,
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: 'AI Components',
      value: aiComponents.length,
      icon: Bot,
      change: '+18%',
      changeType: 'positive'
    },
    {
      name: 'Deployments',
      value: deployments.length,
      icon: Cloud,
      change: '+5%',
      changeType: 'positive'
    },
    {
      name: 'Avg Response Time',
      value: '58ms',
      icon: Activity,
      change: '-8%',
      changeType: 'positive'
    }
  ]

  const recentDeployments = deployments.slice(0, 3)
  const recentComponents = aiComponents.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-primary">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Monitor and manage your AI-augmented microservices
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="card-content">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                  <p className="text-2xl font-semibold text-primary">{stat.value}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <stat.icon className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">{stat.change}</span>
                <span className="text-sm text-muted-foreground ml-2">from last month</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Requests Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">API Requests</h3>
            <p className="text-sm text-muted-foreground">Requests per hour over the last 24 hours</p>
          </div>
          <div className="card-content">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="requests" 
                  stroke="hsl(210 80% 40%)" 
                  fill="hsl(210 80% 40%)" 
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Latency Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Response Time</h3>
            <p className="text-sm text-muted-foreground">Average latency in milliseconds</p>
          </div>
          <div className="card-content">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="hsl(142.1 76.2% 36.3%)" 
                  fill="hsl(142.1 76.2% 36.3%)" 
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Deployments */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Recent Deployments</h3>
              <Link to="/deployments" className="text-sm text-accent hover:underline">
                View all
              </Link>
            </div>
          </div>
          <div className="card-content">
            {recentDeployments.length > 0 ? (
              <div className="space-y-4">
                {recentDeployments.map((deployment) => {
                  const component = aiComponents.find(c => c.id === deployment.ai_component_id)
                  return (
                    <div key={deployment.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                      <div>
                        <p className="font-medium">{component?.name || 'Unknown Component'}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(deployment.deployed_at).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`badge ${
                        deployment.status === 'success' ? 'badge-success' :
                        deployment.status === 'deploying' ? 'badge-warning' :
                        'badge-destructive'
                      }`}>
                        {deployment.status}
                      </span>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Cloud className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No deployments yet</p>
              </div>
            )}
          </div>
        </div>

        {/* AI Components */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">AI Components</h3>
              <Link to="/ai-components" className="text-sm text-accent hover:underline">
                View all
              </Link>
            </div>
          </div>
          <div className="card-content">
            {recentComponents.length > 0 ? (
              <div className="space-y-4">
                {recentComponents.map((component) => (
                  <div key={component.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                    <div className="flex items-center gap-3">
                      <Bot className="h-5 w-5 text-accent" />
                      <div>
                        <p className="font-medium">{component.name}</p>
                        <p className="text-sm text-muted-foreground">{component.ai_model}</p>
                      </div>
                    </div>
                    <span className={`badge ${
                      component.deployment_status === 'deployed' ? 'badge-success' :
                      component.deployment_status === 'deploying' ? 'badge-warning' :
                      'badge-outline'
                    }`}>
                      {component.deployment_status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No AI components yet</p>
                <Link 
                  to="/ai-components" 
                  className="inline-flex items-center gap-2 mt-4 text-accent hover:underline"
                >
                  Create your first component <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold">Quick Actions</h3>
          <p className="text-sm text-muted-foreground">Get started with common tasks</p>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link 
              to="/services" 
              className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
            >
              <Plus className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">Add Service</p>
                <p className="text-sm text-muted-foreground">Register a new microservice</p>
              </div>
            </Link>
            
            <Link 
              to="/ai-components" 
              className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
            >
              <Bot className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">Create AI Component</p>
                <p className="text-sm text-muted-foreground">Build an AI agent</p>
              </div>
            </Link>
            
            <Link 
              to="/deployments" 
              className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
            >
              <Cloud className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">Deploy</p>
                <p className="text-sm text-muted-foreground">Deploy to GCP</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}