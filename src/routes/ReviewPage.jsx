import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ItemRow from '../components/ItemRow'
import PersonList from '../components/PersonList'
import { formatCurrency, calculateSubtotal } from '../utils/currency'

const ReviewPage = ({ 
  parsedItems, 
  setParsedItems, 
  people, 
  setPeople, 
  assignments, 
  setAssignments 
}) => {
  const [showAddItem, setShowAddItem] = useState(false)
  const [newItemName, setNewItemName] = useState('')
  const [newItemPrice, setNewItemPrice] = useState('')
  const navigate = useNavigate()

  // Add new item manually
  const addNewItem = (e) => {
    e.preventDefault()
    if (!newItemName.trim()) return

    const price = parseFloat(newItemPrice) || 0
    const newItem = {
      id: 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      name: newItemName.trim(),
      price: Math.max(0, price),
      quantity: 1
    }

    setParsedItems([...parsedItems, newItem])
    setNewItemName('')
    setNewItemPrice('')
    setShowAddItem(false)
  }

  // Update item details
  const updateItem = (itemId, updates) => {
    setParsedItems(items => 
      items.map(item => 
        item.id === itemId ? { ...item, ...updates } : item
      )
    )
  }

  // Remove item
  const removeItem = (itemId) => {
    setParsedItems(items => items.filter(item => item.id !== itemId))
    // Clean up assignments
    const newAssignments = { ...assignments }
    delete newAssignments[itemId]
    setAssignments(newAssignments)
  }

  // Update item assignment (FIXED - prevent cross-contamination)
  const updateAssignment = (itemId, assignedPeople) => {
    setAssignments(prev => {
      // Create completely new assignments object to prevent reference issues
      const newAssignments = {}
      
      // Copy all existing assignments except the one we're updating
      Object.keys(prev).forEach(id => {
        if (id !== itemId) {
          newAssignments[id] = [...prev[id]] // Create new array copy
        }
      })
      
      // Set the new assignment for this specific item only
      newAssignments[itemId] = [...assignedPeople] // Create new array
      
      console.log('🔧 Assignment update:', itemId, assignedPeople)
      console.log('🔧 New assignments state:', newAssignments)
      
      return newAssignments
    })
  }

  // Remove person and clean up assignments
  const removePerson = (personId) => {
    setPeople(people => people.filter(p => p.id !== personId))
    
    // Remove person from all assignments
    const newAssignments = { ...assignments }
    Object.keys(newAssignments).forEach(itemId => {
      newAssignments[itemId] = newAssignments[itemId].filter(id => id !== personId)
    })
    setAssignments(newAssignments)
  }

  const subtotal = calculateSubtotal(parsedItems)
  const canProceed = people.length > 0 && parsedItems.length > 0

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-text mb-2">
          Check items and assign to people
        </h2>
        <p className="text-text-light">
          Review the scanned items, fix any errors, and assign each item to the people who ordered it.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items section (2/3 width on large screens) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-text">
              Items ({parsedItems.length})
            </h3>
            <button
              onClick={() => setShowAddItem(true)}
              className="btn-secondary text-sm px-3 py-1"
            >
              + Add Item
            </button>
          </div>

          {/* Add new item form */}
          {showAddItem && (
            <form onSubmit={addNewItem} className="card bg-gray-50">
              <h4 className="font-medium text-text mb-3">Add New Item</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="block text-xs text-text-light mb-1">Item name</label>
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="Enter item name"
                    className="input-field"
                    autoFocus
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-text-light mb-1">Price</label>
                  <input
                    type="number"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    placeholder="0.00"
                    className="input-field"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
              </div>
              <div className="flex space-x-2">
                <button type="submit" className="btn-primary px-4 py-2">
                  Add Item
                </button>
                <button 
                  type="button" 
                  onClick={() => {
                    setShowAddItem(false)
                    setNewItemName('')
                    setNewItemPrice('')
                  }}
                  className="btn-secondary px-4 py-2"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Items list */}
          <div className="space-y-3">
            {parsedItems.length === 0 ? (
              <div className="card text-center py-8">
                <p className="text-text-light">No items found. Add items manually or go back to upload a different image.</p>
              </div>
            ) : (
              parsedItems.map(item => (
                <ItemRow
                  key={item.id}
                  item={item}
                  people={people}
                  assignments={assignments}
                  onUpdateItem={updateItem}
                  onRemoveItem={removeItem}
                  onUpdateAssignment={updateAssignment}
                />
              ))
            )}
          </div>

          {/* Subtotal */}
          {parsedItems.length > 0 && (
            <div className="card bg-gray-50">
              <div className="flex justify-between items-center">
                <span className="font-medium text-text">Subtotal</span>
                <span className="text-lg font-semibold text-text">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <p className="text-xs text-text-light mt-1">
                Tax and tip will be added on the final page
              </p>
            </div>
          )}
        </div>

        {/* People section (1/3 width on large screens) */}
        <div className="space-y-4">
          <PersonList 
            people={people}
            setPeople={setPeople}
            assignments={assignments}
            onRemovePerson={removePerson}
          />

          {/* Assignment summary */}
          {people.length > 0 && parsedItems.length > 0 && (
            <div className="card bg-primary/5 border-primary/20">
              <h4 className="font-medium text-text mb-3">Assignment Summary</h4>
              <div className="space-y-2">
                {parsedItems.map(item => {
                  const assignedTo = assignments[item.id] || []
                  const assignedNames = people
                    .filter(p => assignedTo.includes(p.id))
                    .map(p => p.name)
                  
                  return (
                    <div key={item.id} className="text-xs">
                      <div className="font-medium text-text truncate">{item.name}</div>
                      <div className="text-text-light">
                        {assignedNames.length === 0 ? (
                          <span className="text-red-500">Not assigned</span>
                        ) : (
                          assignedNames.join(', ')
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Next button */}
          <div className="sticky bottom-4">
            <button
              onClick={() => navigate('/final')}
              disabled={!canProceed}
              className="w-full btn-primary py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {!canProceed ? (
                people.length === 0 ? 'Add people first' : 'Add items first'
              ) : (
                'Calculate Split →'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewPage