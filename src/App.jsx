import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer.jsx'
import UploadPage from './routes/UploadPage'
import ReviewPage from './routes/ReviewPage'
import FinalPage from './routes/FinalPage'

function App() {
  // Global state for the bill splitting process
  const [billImage, setBillImage] = useState(null)
  const [parsedItems, setParsedItems] = useState([])
  const [people, setPeople] = useState([])
  const [assignments, setAssignments] = useState({}) // itemId -> [personIds]
  const [tipPercent, setTipPercent] = useState(15)
  const [taxPercent, setTaxPercent] = useState(8)

  // Reset all data (for starting over)
  const resetAll = () => {
    setBillImage(null)
    setParsedItems([])
    setPeople([])
    setAssignments({})
    setTipPercent(15)
    setTaxPercent(8)
  }

  return (
    <Router>
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-4xl flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <UploadPage 
                  billImage={billImage}
                  setBillImage={setBillImage}
                  setParsedItems={setParsedItems}
                />
              } 
            />
            <Route 
              path="/review" 
              element={
                parsedItems.length > 0 ? (
                  <ReviewPage 
                    parsedItems={parsedItems}
                    setParsedItems={setParsedItems}
                    people={people}
                    setPeople={setPeople}
                    assignments={assignments}
                    setAssignments={setAssignments}
                  />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
            <Route 
              path="/final" 
              element={
                people.length > 0 && parsedItems.length > 0 ? (
                  <FinalPage 
                    parsedItems={parsedItems}
                    people={people}
                    assignments={assignments}
                    tipPercent={tipPercent}
                    setTipPercent={setTipPercent}
                    taxPercent={taxPercent}
                    setTaxPercent={setTaxPercent}
                    onStartOver={resetAll}
                  />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App