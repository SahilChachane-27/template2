"use client"
import { useEffect, useState } from "react"
import { onAuthStateChanged, type User } from "firebase/auth"

import { useAuth } from "@/firebase"

export function useUser() {
  const auth = useAuth()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth) {
      // if auth is not initialized, we are not loading and there is no user
      setLoading(false)
      setUser(null)
      return
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setUser(user)
        setLoading(false)
      },
      (error) => {
        console.error("Auth state change error:", error)
        setUser(null)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [auth])

  return { user, loading }
}
