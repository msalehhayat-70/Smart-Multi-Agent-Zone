
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const {
    user,
    profile,
    loading,
    profileError
  } = useAuth()

  // Firebase session restore
  if (loading) {
    return (
      <div className="loading-screen">
        <p>Loading your account...</p>
      </div>
    )
  }

  // No logged-in user
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Profile loading failed
  if (profileError) {
    return (
      <div className="loading-screen">
        <div>
          <h2>Unable to load account</h2>
          <p>{profileError}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    )
  }

  // Profile unavailable
  if (!profile) {
    return (
      <div className="loading-screen">
        <div>
          <h2>Account profile unavailable</h2>
          <p>Please try refreshing the page.</p>
          <button onClick={() => window.location.reload()}>
            Restart
          </button>
        </div>
      </div>
    )
  }

  // Account disabled
  if (profile.active === false) {
    return (
      <div className="loading-screen">
        <div>
          <h2>Account access unavailable</h2>
          <p>Please contact the system administrator.</p>
        </div>
      </div>
    )
  }

  return children
}
