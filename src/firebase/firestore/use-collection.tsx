"use client"

import { useState, useEffect } from "react"
import {
  onSnapshot,
  Query,
  DocumentData,
  collection,
  query,
} from "firebase/firestore"
import { useFirestore } from "@/firebase"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

export function useCollection<T>(path: string): {
  data: (T & { id: string })[] | null
  loading: boolean
  error: Error | null
}
export function useCollection<T>(q: Query<T> | null): {
  data: (T & { id: string })[] | null
  loading: boolean
  error: Error | null
}
export function useCollection<T>(
  queryOrPath: Query<T> | string | null
): {
  data: (T & { id: string })[] | null
  loading: boolean
  error: Error | null
} {
  const firestore = useFirestore()
  const [data, setData] = useState<(T & { id: string })[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    setLoading(true)
    setData(null)
    setError(null)

    if (!firestore || !queryOrPath) {
      setLoading(false)
      return
    }

    const q =
      typeof queryOrPath === "string"
        ? query(collection(firestore, queryOrPath))
        : queryOrPath

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const data: (T & { id: string })[] = []
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...(doc.data() as T) })
        })
        setData(data)
        setLoading(false)
      },
      (err) => {
        const permissionError = new FirestorePermissionError({
          path: (q as any).path || "unknown collection",
          operation: "list",
        })
        errorEmitter.emit("permission-error", permissionError)
        setError(permissionError)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [firestore, queryOrPath])

  return { data, loading, error }
}
