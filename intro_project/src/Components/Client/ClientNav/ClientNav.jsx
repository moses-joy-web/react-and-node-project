import React from 'react'
import { Link } from 'react-router-dom'

const ClientNav = () => {
  return (
    <>
      <div className='flex justify-between p-4 bg-black text-white'>
          <div>Logo</div>  
          <div className='flex justify-between gap-4'>
              <Link to=''>Home</Link>
              <Link>SignIn</Link>
              <Link>SignUP</Link>
          </div>
      </div> 
    </>
  )
}

export default ClientNav