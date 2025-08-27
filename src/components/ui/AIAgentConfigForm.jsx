import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Bot, Sparkles, Code, Settings } from 'lucide-react'
import { useApp } from '../../contexts/AppContext'

const configSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  ai_model: z.string().min(1, 'AI model is required'),
  microservice_id: z.string().min(1, 'Microservice is required'),
  capability: z.string().min(1, 'Capability is required'),
  api_endpoint: z.string().optional(),
  environment_vars: z.string().optional(),
})

const AI_MODELS = [
  { value: 'gpt-4', label: 'GPT-4' },
  { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
  { value: 'claude-3', label: 'Claude 3' },
  { value: 'gemini-pro', label: 'Gemini Pro' },
]

const AI_CAPABILITIES = [
  { value: 'text-analysis', label: 'Text Analysis' },
  { value: 'log-analysis', label: 'Log Analysis' },
  { value: 'classification', label: 'Classification' },
  { value: 'summarization', label: 'Summarization' },
  { value: 'translation', label: 'Translation' },
  { value: 'sentiment-analysis', label: 'Sentiment Analysis' },
  { value: 'anomaly-detection', label: 'Anomaly Detection' },
  { value: 'recommendation', label: 'Recommendation' },
]

export default function AIAgentConfigForm({ 
  variant = 'modelSelection',
  onSubmit,
  onCancel,
  initialData = null 
}) {
  const { microservices, createAIComponent } = useApp()
  const [step, setStep] = useState(1)
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(configSchema),
    defaultValues: initialData || {
      name: '',
      description: '',
      ai_model: '',
      microservice_id: '',
      capability: '',
      api_endpoint: '',
      environment_vars: '',
    }
  })

  const watchedValues = watch()

  const handleFormSubmit = async (data) => {
    try {
      const component = await createAIComponent(data)
      if (onSubmit) {
        onSubmit(component)
      }
    } catch (error) {
      console.error('Error creating AI component:', error)
    }
  }

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Bot className="h-6 w-6 text-accent" />
        <h3 className="text-lg font-semibold">Basic Configuration</h3>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Component Name
          </label>
          <input
            {...register('name')}
            className="input"
            placeholder="e.g., Log Analyzer"
          />
          {errors.name && (
            <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Description
          </label>
          <textarea
            {...register('description')}
            className="input min-h-[80px] resize-none"
            placeholder="Describe what this AI component will do..."
          />
          {errors.description && (
            <p className="text-destructive text-sm mt-1">{errors.description.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Target Microservice
          </label>
          <select {...register('microservice_id')} className="input">
            <option value="">Select a microservice</option>
            {microservices.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.microservice_id && (
            <p className="text-destructive text-sm mt-1">{errors.microservice_id.message}</p>
          )}
        </div>
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="h-6 w-6 text-accent" />
        <h3 className="text-lg font-semibold">AI Model Selection</h3>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            AI Model
          </label>
          <select {...register('ai_model')} className="input">
            <option value="">Select an AI model</option>
            {AI_MODELS.map((model) => (
              <option key={model.value} value={model.value}>
                {model.label}
              </option>
            ))}
          </select>
          {errors.ai_model && (
            <p className="text-destructive text-sm mt-1">{errors.ai_model.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Primary Capability
          </label>
          <select {...register('capability')} className="input">
            <option value="">Select a capability</option>
            {AI_CAPABILITIES.map((capability) => (
              <option key={capability.value} value={capability.value}>
                {capability.label}
              </option>
            ))}
          </select>
          {errors.capability && (
            <p className="text-destructive text-sm mt-1">{errors.capability.message}</p>
          )}
        </div>
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Code className="h-6 w-6 text-accent" />
        <h3 className="text-lg font-semibold">API Configuration</h3>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Custom API Endpoint (Optional)
          </label>
          <input
            {...register('api_endpoint')}
            className="input"
            placeholder="/api/v1/analyze"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Environment Variables (Optional)
          </label>
          <textarea
            {...register('environment_vars')}
            className="input min-h-[100px] resize-none font-mono text-sm"
            placeholder="KEY1=value1&#10;KEY2=value2"
          />
          <p className="text-muted-foreground text-xs mt-1">
            One variable per line in KEY=value format
          </p>
        </div>
      </div>
    </div>
  )

  const getCurrentStepIcon = () => {
    switch (step) {
      case 1: return Bot
      case 2: return Sparkles
      case 3: return Code
      default: return Settings
    }
  }

  if (variant === 'modelSelection') {
    return (
      <div className="card max-w-2xl mx-auto">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Create AI Component</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              Step {step} of 3
            </div>
          </div>
          
          <div className="flex items-center mt-4">
            {[1, 2, 3].map((stepNum) => (
              <React.Fragment key={stepNum}>
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                    step >= stepNum
                      ? 'bg-accent text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div
                    className={`h-0.5 w-12 ${
                      step > stepNum ? 'bg-accent' : 'bg-muted'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="card-content">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            <div className="flex justify-between pt-6 border-t border-border mt-6">
              <div>
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="btn btn-outline"
                  >
                    Previous
                  </button>
                )}
              </div>
              
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onCancel}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="btn btn-primary"
                    disabled={
                      (step === 1 && (!watchedValues.name || !watchedValues.description || !watchedValues.microservice_id)) ||
                      (step === 2 && (!watchedValues.ai_model || !watchedValues.capability))
                    }
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Creating...' : 'Create Component'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    )
  }

  // Simplified variant for quick configuration
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold">Quick AI Component Setup</h3>
      </div>
      
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="card-content space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <input {...register('name')} className="input" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                AI Model
              </label>
              <select {...register('ai_model')} className="input">
                <option value="">Select model</option>
                {AI_MODELS.map((model) => (
                  <option key={model.value} value={model.value}>
                    {model.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={onCancel} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}