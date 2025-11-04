import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {
  let navigate = useNavigate()
  return (
    <div className='grid justify-center items-center my-5 text-center'>
      <p className='text-red-600 text-3xl font-semibold'>Page Not Found</p>
      <button className='text-white bg-black px-5 py-2 text-center' onClick={()=>navigate('')}>Back to HomePage</button>
    </div>
  )
}

export default NotFound
