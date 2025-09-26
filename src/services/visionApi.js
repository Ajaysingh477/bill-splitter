import { mockProcessImage } from './mockVision'
import { normalizeApiResponse } from '../utils/parser'

// Main function to process image using Vision API
export const processImage = async (file) => {
  const apiKey = import.meta.env.VITE_LLAMA_VISION_KEY
  const useMock = import.meta.env.VITE_USE_MOCK === 'true'
  
  console.log('🔧 Vision API Debug:')
  console.log('API Key exists:', !!apiKey)
  console.log('Use Mock:', useMock)
  console.log('File:', file.name, file.size, 'bytes')
  
  // ONLY use mock if explicitly requested
  if (useMock) {
    console.log('✅ Using mock data (VITE_USE_MOCK=true)')
    return mockProcessImage(file)
  }

  // Require API key for real processing
  if (!apiKey) {
    console.error('❌ No API key found. Set VITE_LLAMA_VISION_KEY in .env')
    throw new Error('API key required. Check your .env file.')
  }

  try {
    console.log('🚀 Making real API call...')
    
    // Convert file to base64 for API call
    const base64Image = await convertToBase64(file)
    console.log('📷 Image converted to base64, length:', base64Image.length)
    
    // Call the vision API with correct OpenRouter format
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'BillSplit App',
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini', // More reliable for vision tasks
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `Analyze this receipt/bill image and extract all individual menu items with their prices. 

IMPORTANT: Return ONLY a valid JSON array in this exact format:
[
  {"name": "Item Name", "price": 12.99},
  {"name": "Another Item", "price": 8.50}
]

- Include only food/drink items, not tax, tip, or totals
- Price must be a number (not string)
- Do not include any other text, just the JSON array`
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${file.type};base64,${base64Image}`
                }
              }
            ]
          }
        ],
        max_tokens: 1500,
        temperature: 0.0 // More deterministic
      })
    })

    console.log('📡 API Response status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ API Error:', response.status, errorText)
      throw new Error(`API request failed: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    console.log('📄 Raw API response:', data)
    
    const rawContent = data.choices?.[0]?.message?.content || ''
    console.log('💬 API content:', rawContent)
    
    // Parse the JSON response with better error handling
    let parsedData
    try {
      console.log('🔍 Raw content to parse:', rawContent)
      
      // Clean the content - remove markdown formatting if present
      let cleanContent = rawContent.trim()
      
      // Remove markdown code blocks if present
      cleanContent = cleanContent.replace(/```json\n?/g, '').replace(/```\n?/g, '')
      
      // Find JSON array in the content
      const jsonMatch = cleanContent.match(/\[[\s\S]*?\]/g)
      
      if (jsonMatch && jsonMatch[0]) {
        parsedData = JSON.parse(jsonMatch[0])
        console.log('✅ Successfully parsed JSON:', parsedData)
      } else {
        console.log('❌ No JSON array found in response')
        throw new Error('No JSON array found in API response')
      }
      
    } catch (parseError) {
      console.error('❌ JSON Parse Error:', parseError)
      console.log('❌ Content that failed to parse:', rawContent)
      throw new Error(`Failed to parse API response as JSON. The AI might have returned text instead of JSON. Raw response: ${rawContent.substring(0, 200)}...`)
    }

    // Normalize the response to our expected format
    const normalizedData = normalizeApiResponse(parsedData, 'openrouter')
    console.log('🎯 Normalized data:', normalizedData)
    
    if (!normalizedData || normalizedData.length === 0) {
      throw new Error('No items found in the receipt. Try a clearer image.')
    }
    
    return {
      items: normalizedData,
      raw: data // Keep raw response for debugging
    }
    
  } catch (error) {
    console.error('💥 Vision API Error:', error)
    // DON'T fall back to mock - show the real error
    throw error
  }
}

// Helper function to convert file to base64
const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
      // Remove the data URL prefix to get just the base64 string
      const base64 = reader.result.split(',')[1]
      resolve(base64)
    }
    reader.onerror = (error) => reject(error)
  })
}