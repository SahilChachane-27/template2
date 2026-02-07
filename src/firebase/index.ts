'use client';

import {
  type FirebaseApp,
  type FirebaseOptions,
  initializeApp,
  getApps
} from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { Analytics, getAnalytics } from "firebase/analytics";

import { firebaseConfig } from './config';

// Re-export hooks and providers
export { FirebaseProvider, useFirebase, useFirebaseApp, useFirestore, useAuth } from './provider';
export { FirebaseClientProvider } from './client-provider';
export { useUser } from './auth/use-user';
export { useDoc } from './firestore/use-doc';
export { useCollection } from './firestore/use-collection';

type FirebaseInstances = {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
  analytics: Analytics | null;
};

let firebaseInstances: FirebaseInstances | null = null;

export function initializeFirebase(
  config: FirebaseOptions = firebaseConfig
): FirebaseInstances {
  if (firebaseInstances) {
    return firebaseInstances;
  }

  const app = getApps().length > 0 ? getApps()[0] : initializeApp(config);
  const auth = getAuth(app);
  const firestore = getFirestore(app);
  const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

  firebaseInstances = { app, auth, firestore, analytics };
  return firebaseInstances;
}
