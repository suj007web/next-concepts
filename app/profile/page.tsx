"use client"
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

const page = () => {
  const router = useRouter()
  const pathName = usePathname()
  const serachParams = useSearchParams();
  console.log("Current path:", pathName)
  console.log("Search param:", serachParams.get('name'))
  console.log("Search params:", serachParams.getAll('name'))
  console.log("Has name:", serachParams.has('name'))
  return (
    <div>
      Profile Page
      <button
      onClick={()=>{
        router.push('/')
      }}
      className='text-lg px-4 py-2 bg-blue-500 text-white'>Navigate to home page</button>
    </div>
  )
}

export default page
