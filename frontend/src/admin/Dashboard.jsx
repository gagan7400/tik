import React from 'react'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'
export default function Dashboard() {
    return (
        <div className='flex w-full h-full'>
            <Sidebar />
            <div className="w-full h-screen  overflow-y-auto ">
                <Outlet />
            </div>
        </div>
    )
}
