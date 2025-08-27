import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AppContext = createContext()

const initialState = {
  user: null,
  microservices: [],
  aiComponents: [],
  deployments: [],
  loading: false,
  error: null,
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_MICROSERVICES':
      return { ...state, microservices: action.payload }
    case 'ADD_MICROSERVICE':
      return { ...state, microservices: [...state.microservices, action.payload] }
    case 'UPDATE_MICROSERVICE':
      return {
        ...state,
        microservices: state.microservices.map(ms =>
          ms.id === action.payload.id ? action.payload : ms
        )
      }
    case 'DELETE_MICROSERVICE':
      return {
        ...state,
        microservices: state.microservices.filter(ms => ms.id !== action.payload)
      }
    case 'SET_AI_COMPONENTS':
      return { ...state, aiComponents: action.payload }
    case 'ADD_AI_COMPONENT':
      return { ...state, aiComponents: [...state.aiComponents, action.payload] }
    case 'UPDATE_AI_COMPONENT':
      return {
        ...state,
        aiComponents: state.aiComponents.map(comp =>
          comp.id === action.payload.id ? action.payload : comp
        )
      }
    case 'DELETE_AI_COMPONENT':
      return {
        ...state,
        aiComponents: state.aiComponents.filter(comp => comp.id !== action.payload)
      }
    case 'SET_DEPLOYMENTS':
      return { ...state, deployments: action.payload }
    case 'ADD_DEPLOYMENT':
      return { ...state, deployments: [...state.deployments, action.payload] }
    case 'UPDATE_DEPLOYMENT':
      return {
        ...state,
        deployments: state.deployments.map(dep =>
          dep.id === action.payload.id ? action.payload : dep
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    // Mock user for demo purposes
    dispatch({
      type: 'SET_USER',
      payload: {
        id: '1',
        email: 'demo@example.com',
        subscription_tier: 'pro'
      }
    })

    // Load initial data
    loadMicroservices()
    loadAIComponents()
    loadDeployments()
  }, [])

  const loadMicroservices = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      // Mock data for demo
      const mockServices = [
        {
          id: '1',
          name: 'User Service',
          description: 'Handles user authentication and management',
          language: 'Node.js',
          framework: 'Express',
          existing_api_specs: 'OpenAPI 3.0',
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Order Service',
          description: 'Processes and manages customer orders',
          language: 'Python',
          framework: 'FastAPI',
          existing_api_specs: 'OpenAPI 3.0',
          created_at: new Date().toISOString()
        }
      ]
      dispatch({ type: 'SET_MICROSERVICES', payload: mockServices })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const loadAIComponents = async () => {
    try {
      // Mock data for demo
      const mockComponents = [
        {
          id: '1',
          name: 'Log Analyzer',
          description: 'Analyzes service logs for anomalies',
          ai_model: 'gpt-4',
          api_spec: 'OpenAPI 3.0',
          container_image_url: 'gcr.io/project/log-analyzer:v1.0',
          deployment_status: 'deployed',
          version: '1.0.0',
          microservice_id: '1',
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Order Classifier',
          description: 'Classifies orders by priority and complexity',
          ai_model: 'gpt-3.5-turbo',
          api_spec: 'OpenAPI 3.0',
          container_image_url: 'gcr.io/project/order-classifier:v1.0',
          deployment_status: 'deploying',
          version: '1.0.0',
          microservice_id: '2',
          created_at: new Date().toISOString()
        }
      ]
      dispatch({ type: 'SET_AI_COMPONENTS', payload: mockComponents })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
    }
  }

  const loadDeployments = async () => {
    try {
      // Mock data for demo
      const mockDeployments = [
        {
          id: '1',
          ai_component_id: '1',
          status: 'success',
          deployed_at: new Date().toISOString(),
          logs: 'Deployment completed successfully',
          resource_usage: { cpu: '0.5', memory: '512Mi' }
        },
        {
          id: '2',
          ai_component_id: '2',
          status: 'deploying',
          deployed_at: new Date().toISOString(),
          logs: 'Building container image...',
          resource_usage: { cpu: '0.2', memory: '256Mi' }
        }
      ]
      dispatch({ type: 'SET_DEPLOYMENTS', payload: mockDeployments })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
    }
  }

  const createMicroservice = async (serviceData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const newService = {
        id: Date.now().toString(),
        ...serviceData,
        created_at: new Date().toISOString()
      }
      dispatch({ type: 'ADD_MICROSERVICE', payload: newService })
      return newService
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const createAIComponent = async (componentData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const newComponent = {
        id: Date.now().toString(),
        ...componentData,
        deployment_status: 'pending',
        version: '1.0.0',
        created_at: new Date().toISOString()
      }
      dispatch({ type: 'ADD_AI_COMPONENT', payload: newComponent })
      return newComponent
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const deployAIComponent = async (componentId) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      
      // Update component status
      dispatch({
        type: 'UPDATE_AI_COMPONENT',
        payload: { 
          id: componentId, 
          deployment_status: 'deploying' 
        }
      })

      // Simulate deployment process
      setTimeout(() => {
        dispatch({
          type: 'UPDATE_AI_COMPONENT',
          payload: { 
            id: componentId, 
            deployment_status: 'deployed' 
          }
        })

        const newDeployment = {
          id: Date.now().toString(),
          ai_component_id: componentId,
          status: 'success',
          deployed_at: new Date().toISOString(),
          logs: 'Deployment completed successfully',
          resource_usage: { cpu: '0.5', memory: '512Mi' }
        }
        dispatch({ type: 'ADD_DEPLOYMENT', payload: newDeployment })
      }, 3000)

    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const value = {
    ...state,
    createMicroservice,
    createAIComponent,
    deployAIComponent,
    loadMicroservices,
    loadAIComponents,
    loadDeployments
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}