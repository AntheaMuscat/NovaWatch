import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, database } from './firebase'


export const useAuthStore = defineStore('auth', () => {
  const user = ref(null) // stores the currently logged-in user

  // returns true if user is currently logged in, false otherwise
  const isLoggedIn = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin') // return true if logged-in user is admin

  // Listener runs whenever the authentication state changes (e.g., user logs in or out). 
  // also runs on refresh so the user session is restored.
  onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) { //if firebase found a loggee-in user
      //Create a reference to the users Firestore document
      // document id = firebaseUser.uid
      const userRef = doc(database, 'users', firebaseUser.uid) 
      let userDoc = await getDoc(userRef) //  Read the user document from Firestore

      if (!userDoc.exists()) {
        const assignedRole =
          firebaseUser.email === 'admin@novawatch.com' ? 'admin' : 'user'

          // Create the user document with email, default profile image, and assigned role
        await setDoc(userRef, {
          email: firebaseUser.email,
          profileImage: null,
          role: assignedRole
        })

        userDoc = await getDoc(userRef) // Read the document again
      }
      const data = userDoc.data()

      // Store user profile in Pinia
      user.value = {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        profileImage: data.profileImage || null,
        role: data.role || 'user'
      }
    } else {
      // clear Pinia state when user logs out or session expires
      user.value = null
    }
  })
// Register a new user with email and password, then create a corresponding Firestore document with default profile data and role assignment.
  const register = async (email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password)

    const userRef = doc(database, 'users', result.user.uid)

    await setDoc(userRef, {
      email: result.user.email,
      profileImage: null,
      role: result.user.email === 'admin@novawatch.com' ? 'admin' : 'user'
    })

    return result
  }
  // Log in an existing user with email and password
  // onAuthStateChanged will automatically update the Pinia state
  const login = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password)
  }
  // Log out the current user, clear the user state
  const logout = async () => {
    await signOut(auth)
    user.value = null
  }

  // Save the user's profile image as a base64 string in Firestore. 
  const saveProfileImage = async (base64Image) => {
    if (!auth.currentUser) return // Ensure there's a logged-in user before proceeding

    const userRef = doc(database, 'users', auth.currentUser.uid)
    const userDoc = await getDoc(userRef)

    // Keep the existing role if the document exists, otherwise default to 'user'
    const existingRole = userDoc.exists()
      ? userDoc.data().role || 'user'
      : 'user'

      // Update the Firestore document with the new profile image, { merge: true } ensures we don't overwrite other fields like email and role
    await setDoc(
      userRef,
      {
        email: auth.currentUser.email,
        profileImage: base64Image,
        role: existingRole
      },
      { merge: true }
    )

    // Update the Pinia state with the new profile image and existing role so the UI updates without refresh
    if (user.value) {
      user.value.profileImage = base64Image
      user.value.role = existingRole
    }
  }

  return {
    user,
    isLoggedIn,
    isAdmin,
    register,
    login,
    logout,
    saveProfileImage
  }
})