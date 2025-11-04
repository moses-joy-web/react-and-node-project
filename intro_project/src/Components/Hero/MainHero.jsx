// import React, { useState } from 'react'
// import bg from '../../assets/bg.jpg'
// import MainNavBar from '../Navbar/MainNavBar'
// const MainHero = () => {
//   const [count, setCount] = useState(0)
//   const decrement = ()=>{
//     setCount(count - 1)
//   }
//   const increment = ()=>{
//     setCount(count + 1)
//   }
//   return (
//     <div>
//         <div style={{backgroundImage: `url(${bg})`}} className='h-screen bg-cover bg-center text-center text-white'>
//           <MainNavBar />
//      <div className='item-center justify-center pt-36'>
//      <h2 className="text-5xl font-extrabold mb-6">Discover the Future with RLP</h2>
//       <p className="text-xl mb-8">Focuses on sneakers and the business's dedication to serving sneaker enthusiasts.</p>
//       <button className="bg-white text-blue-600 px-8 py-4 rounded shadow-lg hover:bg-gray-100 transition duration-300 font-semibold">
//         Get Started
//       </button> <br />
//       <div className='mt-5 flex justify-center gap-4'>
//       <button className='bg-slate-900 text-white px-6 py-2 rounded-md' onClick={decrement}>(+)Plus</button>
//        <div className='font-semibold'>{count}</div>
//       <button className='bg-blue-500 text-white px-6 py-2 rounded-md' onClick={increment}>(-)Minus</button>
//       </div>
//      </div>
//     </div>
//     </div>
//   )
// }

// export default MainHero

// src/LandingPage.js

import React from "react";
import bg from "../../assets/bg.jpg";
import { Link } from "react-router-dom";
const LandingPage = () => {
  return (
    <div
      className="relative w-full h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative flex items-center justify-center h-full">
        <div className="text-center text-white p-5">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">
            Step Up Your Game
          </h1>
          <p className="text-lg lg:text-xl mb-8">
            Explore the latest trends in sneakers and elevate your style.
          </p>
          <Link to ='/signup'
            className=" text-black font-semibold py-3 px-6 rounded-full shadow-l transition duration-300"
            style={{ backgroundColor: "#fff" }}
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
