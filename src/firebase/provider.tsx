"use client"

import { createContext, useContext, useMemo } from "react"
import { type FirebaseApp } from "firebase/app"
import { type Auth } from "firebase/auth"
import { type Firestore } from "firebase/firestore"
import { FirebaseErrorListener } from "@/components/FirebaseErrorListener"

type FirebaseContextValue = {
  app: FirebaseApp | null
  auth: Auth | null
  firestore: Firestore | null
}

const FirebaseContext = createContext<FirebaseContextValue>({
  app: null,
  auth: null,
  firestore: null,
})

type FirebaseProviderProps = {
  children: React.ReactNode
} & FirebaseContextValue

export function FirebaseProvider({
  children,
  app,
  auth,
  firestore,
}: FirebaseProviderProps) {
  const value = useMemo(() => ({ app, auth, firestore }), [app, auth, firestore]);

  return (
    <FirebaseContext.Provider value={value}>
      {children}
      <FirebaseErrorListener />
    </FirebaseContext.Provider>
  )
}

export const useFirebase = () => useContext(FirebaseContext)
export const useFirebaseApp = () => useContext(FirebaseContext).app
export const useFirestore = () => useContext(FirebaseContext).firestore
export const useAuth = () => useContext(FirebaseContext).auth
