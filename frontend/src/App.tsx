import { useState } from 'react'
import Welcome from './pages/Welcome'
import Onboarding from './pages/onboarding'
import './pages/Welcome.css'
import './pages/onboarding.css'

function App() {
  const [started, setStarted] = useState(false)
  return (
    <>
      {!started ? (
        <Welcome onStart={() => setStarted(true)} />
      ) : (
        <Onboarding />
      )}
    </>
  )
}

export default App