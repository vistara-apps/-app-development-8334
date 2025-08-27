import React from 'react'
import { Server, ExternalLink, Trash2, Edit } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function ServiceCard({ 
  service, 
  variant = 'default',
  onEdit,
  onDelete,
  className 
}) {
  const getStatusBadge = (status) => {
    const statusClasses = {
      active: 'badge-success',
      inactive: 'badge-destructive',
      maintenance: 'badge-warning'
    }
    
    return (
      <span className={cn('badge', statusClasses[status] || 'badge-outline')}>
        {status || 'Unknown'}
      </span>
    )
  }

  return (
    <div className={cn('card animate-fade-in', className)}>
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <Server className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary">{service.name}</h3>
              <p className="text-sm text-muted-foreground">
                {service.language} • {service.framework}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {variant === 'withStatusBadge' && getStatusBadge(service.status)}
            <div className="flex items-center gap-1">
              {onEdit && (
                <button
                  onClick={() => onEdit(service)}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(service.id)}
                  className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card-content">
        <p className="text-muted-foreground mb-4">{service.description}</p>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">API Specification:</span>
            <span className="font-medium">{service.existing_api_specs}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Created:</span>
            <span className="font-medium">
              {new Date(service.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}