import React from 'react'

export default function Loader() {
  return (
    <div className='flex items-center justify-center h-screen'>
        <h1 className='text-2xl font-bold'>Loading...</h1>
        <p className='text-lg text-gray-500'>Please wait while we load the content.</p>
    </div>
  )
}


