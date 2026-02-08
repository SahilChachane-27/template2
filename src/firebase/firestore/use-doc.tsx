"use client"

import { useState, useEffect } from "react"
import { onSnapshot, DocumentReference, DocumentData } from "firebase/firestore"
import { errorEmitter } from "../error-emitter"
import { FirestorePermissionError } from "../errors"

export function useDoc<T>(
  ref: DocumentReference<DocumentData> | null
): { data: (T & { id: string }) | null; loading: boolean; error: Error | null } {
  const [data, setData] = useState<(T & { id: string }) | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const path = ref?.path;

  useEffect(() => {
    if (!ref) {
      setLoading(false)
      setData(null)
      return
    }

    setLoading(true)
    const unsubscribe = onSnapshot(
      ref,
      (doc) => {
        if (doc.exists()) {
          setData({ id: doc.id, ...(doc.data() as T) })
        } else {
          setData(null)
        }
        setLoading(false)
      },
      (err) => {
        const permissionError = new FirestorePermissionError({
          path: ref.path,
          operation: "get",
        })
        errorEmitter.emit("permission-error", permissionError)
        setError(permissionError)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [path])

  return { data, loading, error }
}
