/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, FirebaseApp } from 'firebase/app';
import {
    getAuth,
    Auth,
    GoogleAuthProvider,
    setPersistence,
    browserLocalPersistence,
    signInWithPopup
} from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);

// Initialize Auth with persistence
export const auth: Auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch((error) => {
    console.error('Failed to set auth persistence:', error);
});

// Initialize Firestore
export const db: Firestore = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Google Provider with proper configuration
export const googleProvider: GoogleAuthProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
    prompt: 'select_account',
    login_hint: ''
});

// Helper function to handle Google Sign-In with domain error handling
export const signInWithGoogle = async (): Promise<void> => {
    try {
        await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
        // Handle unauthorized domain error
        if (error?.code === 'auth/unauthorized-domain') {
            throw new Error(
                'This domain is not authorized for Google Sign-In. Please contact the administrator to add this domain to the Firebase Console.'
            );
        }
        // Handle popup blocked
        if (error?.code === 'auth/popup-blocked') {
            throw new Error(
                'Sign-in popup was blocked. Please allow popups for this site and try again.'
            );
        }
        // Handle popup closed
        if (error?.code === 'auth/popup-closed-by-user') {
            throw new Error('Sign-in was cancelled.');
        }
        // Handle network errors
        if (error?.code === 'auth/network-request-failed') {
            throw new Error('Network error. Please check your internet connection and try again.');
        }
        throw error;
    }
};

// User-friendly error messages for Firebase auth errors
export const getAuthErrorMessage = (errorCode: string): string => {
    const errorMessages: Record<string, string> = {
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/user-disabled': 'This account has been disabled.',
        'auth/user-not-found': 'No account found with this email address.',
        'auth/wrong-password': 'Incorrect password. Please try again.',
        'auth/email-already-in-use': 'This email is already registered. Please sign in instead.',
        'auth/weak-password': 'Password must be at least 6 characters long.',
        'auth/operation-not-allowed': 'This sign-in method is not enabled.',
        'auth/requires-recent-login': 'Please sign in again to perform this action.',
        'auth/unauthorized-domain': 'This domain is not authorized for authentication.',
        'auth/popup-blocked': 'Popup was blocked. Please allow popups for this site.',
        'auth/popup-closed-by-user': 'Sign-in was cancelled.',
        'auth/network-request-failed': 'Network error. Please check your connection.',
        'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
        'auth/invalid-credential': 'Invalid email or password.',
    };

    return errorMessages[errorCode] || 'An unexpected error occurred. Please try again.';
};

export { app };
