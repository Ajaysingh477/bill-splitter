import React, { useState, useCallback } from 'react'

const FileUploader = ({ onFileSelect, selectedFile }) => {
  const [dragOver, setDragOver] = useState(false)

  // file selection 
  const handleFileSelect = useCallback((file) => {
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file)
    } else {
      alert('Please select an image file (JPG, PNG, etc.)')
    }
  }, [onFileSelect])

  // Drag and drop handlers
  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }, [handleFileSelect])

  // File input handler
  const handleInputChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  // Upload icn
  const UploadIcon = () => (
    <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
  )

  return (
    <div className="w-full max-w-lg mx-auto">
      <div
        className={`upload-area ${dragOver ? 'dragover' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
          id="file-upload"
        />
        
        {selectedFile ? (
          <div className="space-y-4">
            <div className="w-20 h-20 mx-auto bg-primary/10 rounded-lg flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-text">{selectedFile.name}</p>
              <p className="text-xs text-text-light">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <label
              htmlFor="file-upload"
              className="inline-block btn-secondary cursor-pointer"
            >
              Choose Different Image
            </label>
          </div>
        ) : (
          <div className="space-y-4">
            <UploadIcon />
            <div className="text-center">
              <p className="text-lg font-medium text-text mb-2">
                Drop your receipt here
              </p>
              <p className="text-sm text-text-light mb-6">
                or click to browse for an image
              </p>
              <label
                htmlFor="file-upload"
                className="btn-primary cursor-pointer inline-block"
              >
                Choose Image
              </label>
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-xs text-text-light">
          Supports JPG, PNG and other image formats • Max 10MB
        </p>
      </div>
    </div>
  )
}

export default FileUploader