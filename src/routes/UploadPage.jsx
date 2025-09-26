import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FileUploader from '../components/FileUploader'
import { processImage } from '../services/visionApi'

const UploadPage = ({ billImage, setBillImage, setParsedItems }) => {
  const [isProcessing, setIsProcessing] = useState(false)
  const navigate = useNavigate()

  // Handle the "Process Bill" button click
  const handleProcessBill = async () => {
    if (!billImage) return

    setIsProcessing(true)
    try {
      console.log('🔄 Starting bill processing...')
      const result = await processImage(billImage)
      console.log('✅ Processing complete:', result)
      
      if (!result.items || result.items.length === 0) {
        alert('No items found in the image. Please try a clearer photo or add items manually.')
        return
      }
      
      setParsedItems(result.items || [])
      navigate('/review')
    } catch (error) {
      console.error('❌ Failed to process image:', error)
      
      // Show specific error message to user
      let errorMessage = 'Failed to process the image. '
      if (error.message.includes('API key')) {
        errorMessage += 'Please check your API key in the .env file.'
      } else if (error.message.includes('No items found')) {
        errorMessage += 'Try taking a clearer photo with better lighting.'
      } else {
        errorMessage += error.message || 'Please try again.'
      }
      
      alert(errorMessage)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-text mb-3">
          Let's split this bill! 📝
        </h2>
        <p className="text-text-light">
          Upload a clear photo of your bill or receipt. I'll scan it and extract all the items for you - works with restaurant bills, grocery receipts, and more!
        </p>
      </div>

      <FileUploader onFileSelect={setBillImage} selectedFile={billImage} />

      {billImage && (
        <div className="mt-8 space-y-4">
          <div className="card text-left">
            <h3 className="font-medium text-text mb-3">Preview</h3>
            <img
              src={URL.createObjectURL(billImage)}
              alt="Bill preview"
              className="w-full max-w-md mx-auto rounded-lg border border-border"
            />
          </div>

          <button
            onClick={handleProcessBill}
            disabled={isProcessing}
            className="btn-primary px-8 py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <span className="flex items-center justify-center space-x-2">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Processing...</span>
              </span>
            ) : (
              'Process Bill'
            )}
          </button>

          <p className="text-xs text-text-light">
            This will scan your receipt and extract the items and prices
          </p>
        </div>
      )}

      {/* Tips for better results */}
      <div className="mt-12 text-left card bg-gray-50/50">
        <h3 className="font-medium text-text mb-3">📸 Tips for better results</h3>
        <ul className="text-sm text-text-light space-y-1">
          <li>• Make sure the text is clear and readable</li>
          <li>• Good lighting helps a lot</li>
          <li>• Include the whole receipt in the photo</li>
          <li>• Try to avoid shadows or reflections</li>
        </ul>
      </div>
    </div>
  )
}

export default UploadPage