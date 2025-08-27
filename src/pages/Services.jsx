import React, { useState } from 'react'
import { Plus, Server, Search } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import ServiceCard from '../components/ui/ServiceCard'

export default function Services() {
  const { microservices, createMicroservice } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    language: '',
    framework: '',
    existing_api_specs: 'OpenAPI 3.0'
  })

  const filteredServices = microservices.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createMicroservice(formData)
      setFormData({
        name: '',
        description: '',
        language: '',
        framework: '',
        existing_api_specs: 'OpenAPI 3.0'
      })
      setShowForm(false)
    } catch (error) {
      console.error('Error creating service:', error)
    }
  }

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-primary">Microservices</h1>
          <p className="text-muted-foreground mt-2">
            Manage your microservices and prepare them for AI augmentation
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* Add Service Form */}
      {showForm && (
        <div className="card animate-slide-up">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Add New Microservice</h3>
            <p className="text-sm text-muted-foreground">
              Register an existing microservice to prepare it for AI augmentation
            </p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="card-content space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Service Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input"
                    placeholder="e.g., User Service"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Programming Language
                  </label>
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className="input"
                    required
                  >
                    <option value="">Select language</option>
                    <option value="Node.js">Node.js</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                    <option value="Go">Go</option>
                    <option value="C#">C#</option>
                    <option value="Ruby">Ruby</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Framework
                  </label>
                  <input
                    type="text"
                    name="framework"
                    value={formData.framework}
                    onChange={handleInputChange}
                    className="input"
                    placeholder="e.g., Express, FastAPI, Spring Boot"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    API Specification
                  </label>
                  <select
                    name="existing_api_specs"
                    value={formData.existing_api_specs}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option value="OpenAPI 3.0">OpenAPI 3.0</option>
                    <option value="OpenAPI 2.0">OpenAPI 2.0</option>
                    <option value="GraphQL">GraphQL</option>
                    <option value="REST">REST (No formal spec)</option>
                    <option value="gRPC">gRPC</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="input min-h-[100px] resize-none"
                  placeholder="Describe what this service does and its main responsibilities..."
                  required
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Service
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              variant="withStatusBadge"
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Server className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
          {searchTerm ? (
            <div>
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                No services found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms
              </p>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                No microservices registered
              </h3>
              <p className="text-muted-foreground mb-6">
                Start by adding your first microservice to begin AI augmentation
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="btn btn-primary"
              >
                Add Your First Service
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}