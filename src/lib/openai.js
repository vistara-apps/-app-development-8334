import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY || 'your-api-key',
  dangerouslyAllowBrowser: true
})

export const generateAPIContract = async (description, aiModel) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an expert API designer. Generate OpenAPI 3.0 specifications for AI components.'
        },
        {
          role: 'user',
          content: `Generate an OpenAPI 3.0 specification for an AI component with the following details:
          Description: ${description}
          AI Model: ${aiModel}
          
          The API should include endpoints for processing requests and health checks.`
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Error generating API contract:', error)
    throw error
  }
}

export const generateDockerfile = async (aiModel, description) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an expert DevOps engineer. Generate Dockerfiles for AI microservices.'
        },
        {
          role: 'user',
          content: `Generate a Dockerfile for an AI component with:
          Description: ${description}
          AI Model: ${aiModel}
          
          The container should be optimized for production deployment on Google Cloud Run.`
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Error generating Dockerfile:', error)
    throw error
  }
}

export default openai