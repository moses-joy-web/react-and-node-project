import React from 'react'
import { Outlet } from 'react-router-dom'
import ClientNav from '../ClientNav/ClientNav'

const Layout = () => {
  return (
    <div>
      <h1>This is layout</h1>
      <ClientNav />
      <Outlet />
    </div>
  )
}

export default Layout