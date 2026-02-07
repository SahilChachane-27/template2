"use client"

import { useState, useEffect, useRef } from "react"
import { onSnapshot, DocumentReference, DocumentData } from "firebase/firestore"
import { errorEmitter } from "../error-emitter"
import { FirestorePermissionError } from "../errors"

export function useDoc<T>(
  ref: DocumentReference<DocumentData> | null
): { data: (T & { id: string }) | null; loading: boolean; error: Error | null } {
  const [data, setData] = useState<(T & { id: string }) | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const docRef = useRef(ref)
  docRef.current = ref

  useEffect(() => {
    if (!docRef.current) {
      setLoading(false)
      setData(null)
      return
    }

    setLoading(true)
    const unsubscribe = onSnapshot(
      docRef.current,
      (doc) => {
        if (doc.exists()) {
          setData({ id: doc.id, ...(doc.data() as T) })
        } else {
          setData(null)
        }
        setLoading(false)
      },
      (err) => {
        console.error(err)
        const permissionError = new FirestorePermissionError({
          path: docRef.current.path,
          operation: "get",
        })
        errorEmitter.emit("permission-error", permissionError)
        setError(permissionError)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [docRef.current])

  return { data, loading, error }
}
