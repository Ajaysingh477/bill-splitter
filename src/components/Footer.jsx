import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-border mt-12">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
          <div className="flex items-center space-x-4 text-sm text-text-light">
            <span>Made with ❤️ by Ajay</span>
            <span>•</span>
            <span>Powered by AI Vision</span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm">
            <a 
              href="mailto:rathoresinghajay963@gmail.com" 
              className="text-text-light hover:text-primary transition-colors"
            >
              Contact
            </a>
            <span className="text-text-light">•</span>
            <a 
              href="#" 
              className="text-text-light hover:text-primary transition-colors"
            >
              About
            </a>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border text-center">
          <p className="text-xs text-text-light">
            Upload receipts, assign items to people, and split bills fairly. 
            Works with restaurant bills, grocery receipts, and more!
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer