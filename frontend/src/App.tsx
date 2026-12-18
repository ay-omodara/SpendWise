
import { useState } from 'react'

import Welcome from './pages/Welcome'
import Onboarding from './pages/onboarding'
import Dashboard from './pages/Dashboard'
import type { UserProfile } from './pages/onboarding'

function App() {
  const [started, setStarted] = useState(false)
  const [profile, setProfile] = useState<UserProfile | null>(null)

  return (
    <>
      {started ? (
        profile ? (
          <Dashboard profile={profile} />
        ) : (
          <Onboarding onComplete={(userProfile) => setProfile(userProfile)} />
        )
      ) : (
        <Welcome onStart={() => setStarted(true)} />
      )}
    </>
  )
}

export default App
