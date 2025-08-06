"use client"

import { useRouter } from 'next/navigation'
import React from 'react'

const NotFoundPage = () => {
    const router = useRouter()
  return (
    <div>
        <h1 className="text-3xl font-bold mb-4">404 - Page Not Found</h1>
        <p className="text-gray-600 mb-4">Sorry, the page you are looking for does not exist.</p>
        <div className="bg-red-100 p-4 rounded-lg text-black">
            <h2 className="text-xl font-semibold mb-2">Not Found</h2>
            <p>Please check the URL or return to the homepage.</p>
            <button
                onClick={() => router.push('/')}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
                Go to Home
            </button>
        </div>
    </div>
  )
}

export default NotFoundPage
