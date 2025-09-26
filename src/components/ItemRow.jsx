import React, { useState } from 'react'
import { formatCurrency } from '../utils/currency'

const ItemRow = ({ item, people, assignments, onUpdateItem, onRemoveItem, onUpdateAssignment }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(item.name)
  const [editPrice, setEditPrice] = useState(item.price.toString())
  const [editQuantity, setEditQuantity] = useState(item.quantity || 1)

  const assignedTo = assignments[item.id] || []

  // Save edits
  const saveEdits = () => {
    const price = parseFloat(editPrice) || 0
    const quantity = parseInt(editQuantity) || 1
    
    onUpdateItem(item.id, {
      name: editName.trim() || 'Unnamed Item',
      price: Math.max(0, price),
      quantity: Math.max(1, quantity)
    })
    
    setIsEditing(false)
  }

  // Cancel edits
  const cancelEdits = () => {
    setEditName(item.name)
    setEditPrice(item.price.toString())
    setEditQuantity(item.quantity || 1)
    setIsEditing(false)
  }

  // Toggle person assignment to this item (FIXED - each item independent)
  const togglePersonAssignment = (personId) => {
    const currentAssignments = assignedTo || [] // Ensure it's an array
    const isCurrentlyAssigned = currentAssignments.includes(personId)
    
    const newAssignments = isCurrentlyAssigned
      ? currentAssignments.filter(id => id !== personId) // Remove person
      : [...currentAssignments, personId] // Add person
    
    // Only update THIS specific item's assignments
    onUpdateAssignment(item.id, newAssignments)
  }

  // Get assigned people names for display
  const getAssignedNames = () => {
    return people
      .filter(person => assignedTo.includes(person.id))
      .map(person => person.name)
      .join(', ')
  }

  const itemTotal = (item.price * (item.quantity || 1))

  return (
    <div className="border border-border rounded-lg p-4 space-y-3">
      {isEditing ? (
        // Editing mode
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-text-light mb-1">Item name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="input-field text-sm"
                placeholder="Item name"
              />
            </div>
            <div>
              <label className="block text-xs text-text-light mb-1">Price</label>
              <input
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="input-field text-sm"
                step="0.01"
                min="0"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-xs text-text-light mb-1">Quantity</label>
              <input
                type="number"
                value={editQuantity}
                onChange={(e) => setEditQuantity(e.target.value)}
                className="input-field text-sm"
                min="1"
                placeholder="1"
              />
            </div>
          </div>
          <div className="flex space-x-2">
            <button onClick={saveEdits} className="btn-primary text-sm px-3 py-1">
              Save
            </button>
            <button onClick={cancelEdits} className="btn-secondary text-sm px-3 py-1">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        // View mode
        <div>
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h4 className="font-medium text-text">{item.name}</h4>
              <div className="flex items-center space-x-4 text-sm text-text-light mt-1">
                <span>{formatCurrency(item.price)}</span>
                {(item.quantity || 1) > 1 && (
                  <span>× {item.quantity}</span>
                )}
                <span className="font-medium">{formatCurrency(itemTotal)}</span>
              </div>
            </div>
            <div className="flex space-x-1 ml-4">
              <button
                onClick={() => setIsEditing(true)}
                className="text-text-light hover:text-primary p-1 rounded"
                title="Edit item"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onRemoveItem(item.id)}
                className="text-text-light hover:text-red-500 p-1 rounded"
                title="Remove item"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Assignment section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-light">Assigned to:</span>
              <span className="text-xs text-text-light">
                {assignedTo.length} of {people.length} people
              </span>
            </div>

            {people.length === 0 ? (
              <p className="text-xs text-text-light italic">Add people to assign items</p>
            ) : (
              <>
                <div className="flex flex-wrap gap-1">
                  {people.map(person => (
                    <button
                      key={person.id}
                      onClick={() => togglePersonAssignment(person.id)}
                      className={`text-xs px-2 py-1 rounded-full transition-colors ${
                        assignedTo.includes(person.id)
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-text-light hover:bg-gray-200'
                      }`}
                    >
                      {person.initials}
                    </button>
                  ))}
                </div>
                
                {assignedTo.length > 0 && (
                  <p className="text-xs text-text-light">
                    {getAssignedNames()}
                    {assignedTo.length > 1 && (
                      <span className="ml-1">
                        ({formatCurrency(itemTotal / assignedTo.length)} each)
                      </span>
                    )}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ItemRow