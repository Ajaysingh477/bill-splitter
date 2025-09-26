// Normalize API responses from different vision providers
export const normalizeApiResponse = (rawData, provider = 'openrouter') => {
  if (!rawData) return []
  
  // If it's already an array of items with name/price, return as-is
  if (Array.isArray(rawData)) {
    return rawData.map(item => normalizeItem(item))
  }
  
  // Handle different provider response formats
  switch (provider) {
    case 'openrouter':
      return normalizeOpenRouterResponse(rawData)
    case 'llama-vision':
      return normalizeLlamaVisionResponse(rawData)
    case 'openai-gpt4-vision':
      return normalizeOpenAIResponse(rawData)
    default:
      return normalizeGenericResponse(rawData)
  }
}

// Normalize individual item to ensure consistent format
const normalizeItem = (item) => {
  let price = 0
  let name = 'Unknown Item'
  
  // Extract price - handle various formats
  if (typeof item.price === 'number') {
    price = item.price
  } else if (typeof item.price === 'string') {
    // Remove currency symbols and parse
    const priceMatch = item.price.match(/[\d.]+/)
    price = priceMatch ? parseFloat(priceMatch[0]) : 0
  }
  
  // Extract name
  if (typeof item.name === 'string' && item.name.trim()) {
    name = item.name.trim()
  } else if (typeof item.item === 'string' && item.item.trim()) {
    name = item.item.trim()
  } else if (typeof item.description === 'string' && item.description.trim()) {
    name = item.description.trim()
  }
  
  return {
    id: generateItemId(),
    name: name,
    price: Math.max(0, price), // Ensure price is not negative
    quantity: 1 // Default quantity
  }
}

// Generate unique ID for items
const generateItemId = () => {
  return 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
}

// Provider-specific normalizers
const normalizeOpenRouterResponse = (data) => {
  // OpenRouter returns the same format as OpenAI
  if (Array.isArray(data)) {
    return data.map(item => normalizeItem(item))
  }
  
  // Handle object with items array
  if (data.items && Array.isArray(data.items)) {
    return data.items.map(item => normalizeItem(item))
  }
  
  return []
}

const normalizeLlamaVisionResponse = (data) => {
  if (Array.isArray(data)) {
    return data.map(item => normalizeItem(item))
  }
  
  // Handle object with items array
  if (data.items && Array.isArray(data.items)) {
    return data.items.map(item => normalizeItem(item))
  }
  
  return []
}

const normalizeOpenAIResponse = (data) => {
  // OpenAI might return different structure
  if (data.items && Array.isArray(data.items)) {
    return data.items.map(item => normalizeItem(item))
  }
  
  if (Array.isArray(data)) {
    return data.map(item => normalizeItem(item))
  }
  
  return []
}

const normalizeGenericResponse = (data) => {
  // Try to find items in various possible structures
  if (Array.isArray(data)) {
    return data.map(item => normalizeItem(item))
  }
  
  // Look for common property names
  const possibleArrays = ['items', 'products', 'line_items', 'entries']
  for (const prop of possibleArrays) {
    if (data[prop] && Array.isArray(data[prop])) {
      return data[prop].map(item => normalizeItem(item))
    }
  }
  
  return []
}

// Validate parsed items
export const validateItems = (items) => {
  if (!Array.isArray(items)) {
    return []
  }
  
  return items.filter(item => {
    // Must have a name and a valid price
    return item.name && 
           typeof item.name === 'string' && 
           item.name.trim().length > 0 &&
           typeof item.price === 'number' && 
           item.price >= 0
  })
}