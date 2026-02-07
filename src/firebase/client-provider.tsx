"use client"

import { useState, useEffect } from "react"
import { FirebaseProvider, initializeFirebase } from "@/firebase"

type Props = {
  children: React.ReactNode
}

export function FirebaseClientProvider({ children }: Props) {
  const [instances, setInstances] = useState(() => initializeFirebase())

  // We only want to initialize firebase once, so we'll do it on the client
  // in a useEffect.
  useEffect(() => {
    // initializeFirebase is idempotent, so we can call it again
    setInstances(initializeFirebase())
  }, [])

  return <FirebaseProvider {...instances}>{children}</FirebaseProvider>
}
