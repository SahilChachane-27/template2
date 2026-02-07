"use client"

import { createContext, useContext } from "react"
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
  return (
    <FirebaseContext.Provider value={{ app, auth, firestore }}>
      {children}
      <FirebaseErrorListener />
    </FirebaseContext.Provider>
  )
}

export const useFirebase = () => useContext(FirebaseContext)
export const useFirebaseApp = () => useContext(FirebaseContext).app
export const useFirestore = () => useContext(FirebaseContext).firestore
export const useAuth = () => useContext(FirebaseContext).auth
