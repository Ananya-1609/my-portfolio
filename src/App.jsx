import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import SmoothScroll from './components/SmoothScroll'
import HomePage from './pages/HomePage'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <SmoothScroll />
      <AnimatePresence mode="wait">
        {loading ? <LoadingScreen key="loading" /> : <HomePage key="home" />}
      </AnimatePresence>
    </>
  )
}

export default App
