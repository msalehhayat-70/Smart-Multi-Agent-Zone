
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'

import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

import {
  auth,
  db,
  isFirebaseConfigured
} from '../firebase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [profileError, setProfileError] = useState('')

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false)
      return
    }

    let mounted = true

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!mounted) return

      setUser(firebaseUser)
      setProfile(null)
      setProfileError('')

      if (!firebaseUser) {
        setLoading(false)
        return
      }

      try {
        const profileRef = doc(db, 'users', firebaseUser.uid)
        const snapshot = await getDoc(profileRef)

        if (!mounted) return

        if (!snapshot.exists()) {
          throw new Error('Your account profile does not exist in Firestore.')
        }

        setProfile(snapshot.data())

      } catch (error) {
        console.error('Profile loading error:', error)

        if (mounted) {
          setProfileError(error.message || 'Unable to load profile.')
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }, (error) => {
      if (!mounted) return

      console.error('Authentication error:', error)
      setProfileError(error.message)
      setLoading(false)
    })

    return () => {
      mounted = false
      unsubscribe()
    }
  }, [])

  const value = useMemo(() => ({
    user,
    profile,
    loading,
    profileError
  }), [user, profile, loading, profileError])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
