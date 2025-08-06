import React from 'react'
import Link from 'next/link'

const layout = ({children} : {
    children : React.ReactNode
}) => {
  return (
    <div>
        <div  className='flex'>
            <aside className='w-64 bg-gray-200 p-4 text-black '>
                <nav>
                    <ul>
                        <li><Link href="/dashboard" className="text-blue-600 hover:underline">Dashboard</Link></li>
                        <li><Link href="/dashboard/analytics" className="text-blue-600 hover:underline">Analytics</Link></li>
                        <li><Link href="/profile/account" className="text-blue-600 hover:underline">Account</Link></li>
                    </ul>
                </nav>
            </aside>
            <div className='flex-1 p-4'>
                {children}
            </div>
        </div>
    </div>
  )
}

export default layout
