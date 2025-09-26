import React, { useState } from 'react'

const PersonList = ({ people, setPeople, assignments, onRemovePerson }) => {
  const [newPersonName, setNewPersonName] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)

  // Add a new person
  const addPerson = (e) => {
    e.preventDefault()
    if (!newPersonName.trim()) return

    const newPerson = {
      id: 'person_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      name: newPersonName.trim(),
      initials: getInitials(newPersonName.trim())
    }

    setPeople([...people, newPerson])
    setNewPersonName('')
    setShowAddForm(false)
  }

  // Generate initials from name
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0]?.toUpperCase())
      .join('')
      .slice(0, 2)
  }

  // Count items assigned to person
  const getAssignedItemsCount = (personId) => {
    return Object.values(assignments).filter(assignedPeople => 
      assignedPeople.includes(personId)
    ).length
  }

  // Remove person (with confirmation)
  const handleRemovePerson = (personId, personName) => {
    const assignedCount = getAssignedItemsCount(personId)
    
    if (assignedCount > 0) {
      const confirmed = window.confirm(
        `${personName} is assigned to ${assignedCount} items. Remove them anyway?`
      )
      if (!confirmed) return
    }
    
    onRemovePerson(personId)
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text">People ({people.length})</h3>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary text-sm px-3 py-1"
        >
          + Add Person
        </button>
      </div>

      {/* Add person form */}
      {showAddForm && (
        <form onSubmit={addPerson} className="mb-4 p-3 border border-border rounded-lg bg-gray-50">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newPersonName}
              onChange={(e) => setNewPersonName(e.target.value)}
              placeholder="Enter person's name"
              className="input-field flex-1"
              autoFocus
              maxLength={50}
            />
            <button type="submit" className="btn-primary px-3 py-2">
              Add
            </button>
            <button 
              type="button" 
              onClick={() => {
                setShowAddForm(false)
                setNewPersonName('')
              }}
              className="btn-secondary px-3 py-2"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* People list */}
      <div className="space-y-2">
        {people.length === 0 ? (
          <p className="text-text-light text-sm py-4 text-center">
            No people added yet. Add people to start assigning items.
          </p>
        ) : (
          people.map(person => (
            <div
              key={person.id}
              className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/20 text-primary rounded-full flex items-center justify-center text-sm font-medium">
                  {person.initials}
                </div>
                <div>
                  <p className="font-medium text-text">{person.name}</p>
                  <p className="text-xs text-text-light">
                    {getAssignedItemsCount(person.id)} items assigned
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => handleRemovePerson(person.id, person.name)}
                className="text-red-500 hover:text-red-700 p-1 rounded"
                title={`Remove ${person.name}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>

      {/* Quick add common Indian names */}
      {people.length === 0 && !showAddForm && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-text-light mb-2">Quick add:</p>
          <div className="flex flex-wrap gap-1">
            {['Me', 'Ajay', 'Priya', 'Rohit', 'Anita', 'Raj'].map(name => (
              <button
                key={name}
                onClick={() => {
                  setNewPersonName(name)
                  setShowAddForm(true)
                }}
                className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-text-light"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default PersonList