import React from 'react'
import { formatCurrency, calculatePersonShare, calculatePersonTotal } from '../utils/currency'

const SummaryCard = ({ person, items, assignments, subtotal, taxPercent, tipPercent }) => {
  const personSubtotal = calculatePersonShare(items, assignments, person.id)
  const personTotal = calculatePersonTotal(personSubtotal, subtotal, taxPercent, tipPercent)
  
  // Get items assigned to this person
  const assignedItems = items.filter(item => {
    const assignedTo = assignments[item.id] || []
    return assignedTo.includes(person.id)
  })

  // Calculate person's share of tax and tip
  const personRatio = subtotal > 0 ? personSubtotal / subtotal : 0
  const personTax = (subtotal * taxPercent / 100) * personRatio
  const personTip = (subtotal * tipPercent / 100) * personRatio

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-primary/20 text-primary rounded-full flex items-center justify-center font-medium">
          {person.initials}
        </div>
        <div>
          <h3 className="font-semibold text-text">{person.name}</h3>
          <p className="text-sm text-text-light">{assignedItems.length} items</p>
        </div>
      </div>

      {/* Items breakdown */}
      <div className="space-y-2 mb-4">
        {assignedItems.length === 0 ? (
          <p className="text-sm text-text-light italic">No items assigned</p>
        ) : (
          assignedItems.map(item => {
            const assignedTo = assignments[item.id] || []
            const shareCount = assignedTo.length
            const itemTotal = item.price * (item.quantity || 1)
            const personShare = shareCount > 0 ? itemTotal / shareCount : 0
            
            return (
              <div key={item.id} className="flex justify-between items-start text-sm">
                <div className="flex-1 pr-2">
                  <div className="text-text">{item.name}</div>
                  {shareCount > 1 && (
                    <div className="text-xs text-text-light">
                      Split {shareCount} ways
                    </div>
                  )}
                </div>
                <div className="text-text font-medium">
                  {formatCurrency(personShare)}
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Calculations */}
      <div className="border-t border-border pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-text-light">Subtotal</span>
          <span className="text-text">{formatCurrency(personSubtotal)}</span>
        </div>
        
        {taxPercent > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-text-light">Tax ({taxPercent}%)</span>
            <span className="text-text">{formatCurrency(personTax)}</span>
          </div>
        )}
        
        {tipPercent > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-text-light">Tip ({tipPercent}%)</span>
            <span className="text-text">{formatCurrency(personTip)}</span>
          </div>
        )}
        
        <div className="flex justify-between text-base font-semibold pt-2 border-t border-border">
          <span className="text-text">Total</span>
          <span className="text-primary text-lg">{formatCurrency(personTotal)}</span>
        </div>
      </div>
    </div>
  )
}

export default SummaryCard