'use client';
import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';

// This is a client component that listens for Firestore permission errors
// and throws them to be caught by the Next.js error overlay.
// This is only for development mode.
export function FirebaseErrorListener() {
  useEffect(() => {
    const handleError = (error: Error) => {
      // In development, we want to see the error overlay
      if (process.env.NODE_ENV === 'development') {
        // Throwing the error here will cause the Next.js error overlay to appear.
        setTimeout(() => {
          throw error;
        }, 0);
      } else {
        // In production, you might want to log to a service like Sentry.
        console.error("Caught a Firestore permission error:", error);
      }
    };

    errorEmitter.on('permission-error', handleError);
    
    // Clean up the listener when the component unmounts
    return () => {
        errorEmitter.removeListener('permission-error', handleError);
    };

  }, []);

  return null; // This component doesn't render anything
}
