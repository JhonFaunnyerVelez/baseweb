# Firebase Configuration - Yalaku Lodge

## Overview
This project is configured with Firebase services including Firestore, Authentication, Storage, and Analytics.

## Configuration Files

### 1. Firebase Configuration (`src/lib/firebase.ts`)
Contains the main Firebase initialization with all services:
- **Firestore Database** (`db`)
- **Authentication** (`auth`) 
- **Cloud Storage** (`storage`)
- **Analytics** (`analytics`)

### 2. Firebase Initialization (`src/components/FirebaseConfig.astro`)
Automatically initializes Firebase when the app loads. This component is included in the main layout.

## Usage Examples

### Import Firebase Services
```javascript
import { db, auth, storage } from '../lib/firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
```

### Firestore Database Operations
```javascript
// Add a document
const docRef = await addDoc(collection(db, 'hotels'), {
  name: 'Yalaku Lodge',
  location: 'Peru',
  rating: 4.8
});

// Get documents
const querySnapshot = await getDocs(collection(db, 'hotels'));
querySnapshot.forEach((doc) => {
  console.log(doc.id, doc.data());
});
```

### Authentication
```javascript
// Sign in user
await signInWithEmailAndPassword(auth, email, password);

// Sign out user
await signOut(auth);

// Listen to auth state changes
auth.onAuthStateChanged((user) => {
  if (user) {
    // User is signed in
    console.log('User:', user.email);
  } else {
    // User is signed out
  }
});
```

### Cloud Storage
```javascript
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// Upload file
const storageRef = ref(storage, 'images/hotel.jpg');
await uploadBytes(storageRef, file);

// Get download URL
const url = await getDownloadURL(storageRef);
```

## Firebase Project Details
- **Project ID**: yalakuhotel-web
- **Auth Domain**: yalakuhotel-web.firebaseapp.com
- **Storage Bucket**: yalakuhotel-web.firebasestorage.app

## Testing
Visit `http://localhost:4321/firebase-test` to see the Firebase configuration test page.

## Security Rules
Make sure to configure appropriate security rules in your Firebase console for:
- Firestore database access
- Storage file access
- Authentication providers

## Environment Variables
For production, consider moving the Firebase configuration to environment variables for better security.
