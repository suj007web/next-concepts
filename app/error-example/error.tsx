"use client"

import { useEffect } from "react"


export default function ErrorFallbackUI({ error, reset } : {
    error : Error & { digest? : string },
    reset : () => void
} ) {

    useEffect(()=>{
        // send a report to your error tracking service
    }, [])

    return (
        <div className="p-6 bg-red-100 text-red-800 rounded-lg">
            <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
            <p className="mb-4">Error: {error.message}</p>
            {error.digest && <p className="text-sm">Error Digest: {error.digest}</p>}
            <button 
                onClick={reset} 
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg">
                Try Again
            </button>
        </div>
    )
}