// Mock vision service for testing without API key
export const mockProcessImage = async (file) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Sample parsed items that would come from a restaurant bill
  const mockItems = [
    { name: 'Chicken Caesar Salad', price: 14.50 },
    { name: 'Margherita Pizza', price: 18.00 },
    { name: 'Grilled Salmon', price: 26.00 },
    { name: 'Craft Beer - IPA', price: 7.50 },
    { name: 'Glass of Chardonnay', price: 9.00 },
    { name: 'Chocolate Cake', price: 8.50 },
    { name: 'Coffee', price: 3.50 },
  ]
  
  return {
    items: mockItems,
    raw: {
      source: 'mock',
      filename: file.name,
      timestamp: new Date().toISOString()
    }
  }
}

// Alternative mock data sets for variety
export const getMockDataSet = (setName = 'restaurant') => {
  const dataSets = {
    restaurant: [
      { name: 'Chicken Caesar Salad', price: 14.50 },
      { name: 'Margherita Pizza', price: 18.00 },
      { name: 'Grilled Salmon', price: 26.00 },
      { name: 'Craft Beer - IPA', price: 7.50 },
      { name: 'Glass of Chardonnay', price: 9.00 },
    ],
    grocery: [
      { name: 'Organic Bananas', price: 3.99 },
      { name: 'Whole Milk', price: 4.29 },
      { name: 'Sourdough Bread', price: 5.99 },
      { name: 'Free Range Eggs', price: 6.99 },
      { name: 'Greek Yogurt', price: 4.99 },
      { name: 'Avocados (3 pack)', price: 5.49 },
    ],
    coffee: [
      { name: 'Large Americano', price: 4.25 },
      { name: 'Cappuccino', price: 5.50 },
      { name: 'Blueberry Muffin', price: 3.75 },
      { name: 'Breakfast Sandwich', price: 7.99 },
    ]
  }
  
  return dataSets[setName] || dataSets.restaurant
}