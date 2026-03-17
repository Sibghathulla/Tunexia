// src/services/auth.js
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from './firebase';  // Import the auth instance from firebase.js

// Sign Up function
export const signUp = async (email, password) => {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    console.log('User signed up!');
  } catch (error) {
    console.error('Sign Up Error:', error.message);
  }
};

// Log In function
export const logIn = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    console.log('User logged in!');
  } catch (error) {
    console.error('Log In Error:', error.message);
  }
};

// Log Out function
export const logOut = async () => {
  try {
    await signOut(auth);
    console.log('User logged out!');
  } catch (error) {
    console.error('Log Out Error:', error.message);
  }
};
