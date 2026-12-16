
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'

import {
  doc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore'

import {
  auth,
  db,
  isFirebaseConfigured
} from '../firebase'

function requireFirebase() {
  if (!isFirebaseConfigured || !auth || !db) {
    throw new Error('Firebase is not configured. Check your .env file.')
  }
}

export async function registerWithEmail(name, email, password) {
  requireFirebase()

  const credential = await createUserWithEmailAndPassword(
    auth,
    email.trim(),
    password
  )

  const cleanName = name.trim()

  try {
    if (cleanName) {
      await updateProfile(credential.user, {
        displayName: cleanName
      })
    }

    await setDoc(
      doc(db, 'users', credential.user.uid),
      {
        uid: credential.user.uid,
        displayName: cleanName,
        email: credential.user.email,
        role: 'citizen',
        departmentId: null,
        active: true,
        createdAt: serverTimestamp()
      }
    )

    return credential.user

  } catch (error) {
    console.error('Registration profile error:', error)
    throw new Error(
      `Account created, but profile setup failed: ${error.message}`
    )
  }
}

export async function loginWithEmail(email, password) {
  requireFirebase()

  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password
  )

  return credential.user
}

export async function logout() {
  requireFirebase()
  return signOut(auth)
}
