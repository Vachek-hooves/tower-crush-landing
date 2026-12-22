import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Firebase project: tower-crush-landing (separate from any other project).
const firebaseConfig = {
  apiKey: 'AIzaSyB4VV_1DZc8BvIVjaQCjxnk1_UgITNUqKw',
  authDomain: 'tower-crush-landing.firebaseapp.com',
  projectId: 'tower-crush-landing',
  storageBucket: 'tower-crush-landing.firebasestorage.app',
  messagingSenderId: '409458938403',
  appId: '1:409458938403:web:c3609800f05d3837b89796',
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
