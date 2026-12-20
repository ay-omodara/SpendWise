
import { useState } from 'react'

import Welcome from './pages/Welcome'
import Onboarding from './pages/onboarding'
import Dashboard from './pages/Dashboard'
import type { UserProfile } from './pages/onboarding'

function App() {
  const [started, setStarted] = useState(false)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  function onStart(){
    setStarted(true)
  }
  function handleComplete(userProfile: UserProfile) {
  setProfile(userProfile)
  }
  return (
    <>
      {started ? (
        profile ? (
          <Dashboard profile={profile} />
        ) : (
          <Onboarding onComplete={handleComplete} />
        )
      ) : (
        <Welcome onStart={onStart} />
      )}
    </>
  )
}

export default App
