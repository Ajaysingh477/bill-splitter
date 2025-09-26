import React from 'react'
import { useLocation } from 'react-router-dom'

const Header = () => {
  const location = useLocation()
  
  // svg for the site
  const ReceiptIcon = () => (
    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
        d="M9 12h6m-6 4h6m2 5l-3-3h-12a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2v11.5z" />
    </svg>
  )

  //  page title based on current route
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Upload your bill'
      case '/review':
        return 'Check items & assign people'
      case '/final':
        return 'Final split amounts'
      default:
        return 'Split bills easily'
    }
  }

  return (
    <header className="bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4 max-w-4xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ReceiptIcon />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-semibold text-text">BillSplit</h1>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  by Ajay
                </span>
              </div>
              <p className="text-sm text-text-light">{getPageTitle()}</p>
            </div>
          </div>
          
          {/*  progress indicator */}
          <div className="flex space-x-2">
            <div className={`w-3 h-3 rounded-full ${
              location.pathname === '/' ? 'bg-primary' : 'bg-gray-300'
            }`} />
            <div className={`w-3 h-3 rounded-full ${
              location.pathname === '/review' ? 'bg-primary' : 'bg-gray-300'
            }`} />
            <div className={`w-3 h-3 rounded-full ${
              location.pathname === '/final' ? 'bg-primary' : 'bg-gray-300'
            }`} />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header