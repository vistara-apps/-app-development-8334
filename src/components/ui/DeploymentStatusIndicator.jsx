import React from 'react'
import { CheckCircle, AlertCircle, Clock, XCircle } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function DeploymentStatusIndicator({ 
  status, 
  variant = 'default',
  className 
}) {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'success':
      case 'deployed':
        return {
          icon: CheckCircle,
          label: 'Deployed',
          className: 'text-success',
          badgeClass: 'badge-success'
        }
      case 'failed':
      case 'error':
        return {
          icon: XCircle,
          label: 'Failed',
          className: 'text-destructive',
          badgeClass: 'badge-destructive'
        }
      case 'deploying':
      case 'building':
      case 'pending':
        return {
          icon: Clock,
          label: 'Deploying',
          className: 'text-warning',
          badgeClass: 'badge-warning'
        }
      default:
        return {
          icon: AlertCircle,
          label: 'Unknown',
          className: 'text-muted-foreground',
          badgeClass: 'badge-outline'
        }
    }
  }

  const config = getStatusConfig(status)
  const Icon = config.icon

  if (variant === 'success') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success/10">
          <CheckCircle className="h-4 w-4 text-success" />
        </div>
        <div>
          <div className="text-sm font-medium text-success">Deployment Successful</div>
          <div className="text-xs text-muted-foreground">Ready to receive traffic</div>
        </div>
      </div>
    )
  }

  if (variant === 'failed') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10">
          <XCircle className="h-4 w-4 text-destructive" />
        </div>
        <div>
          <div className="text-sm font-medium text-destructive">Deployment Failed</div>
          <div className="text-xs text-muted-foreground">Check logs for details</div>
        </div>
      </div>
    )
  }

  if (variant === 'deploying') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-warning/10">
          <Clock className="h-4 w-4 text-warning animate-spin" />
        </div>
        <div>
          <div className="text-sm font-medium text-warning">Deploying...</div>
          <div className="text-xs text-muted-foreground">This may take a few minutes</div>
        </div>
      </div>
    )
  }

  // Default variant
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Icon className={cn('h-4 w-4', config.className)} />
      <span className={cn('badge', config.badgeClass)}>
        {config.label}
      </span>
    </div>
  )
}