import React, { useEffect } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import ClientNav from '../ClientNav/ClientNav'
import axios from 'axios'

const ClientDashboard = () => {
//  const navigate = useNavigate()
//   useEffect(() => {
//     verifyToken()
//     const interval = setInterval(verifyToken, 6000)
//     return () => clearInterval(interval)
// }, [navigate])

// const verifyToken = () => {

//       const storedToken= localStorage.getItem("token")
//       if (!storedToken) {
//           console.warn("No token found");
//           navigate("/signin")
//           return;
//       }

//       let toVerifyToken;

//       try {
//         toVerifyToken = JSON.parse(storeToken);
//       } catch (error) {
//         console.log("invalid Token");
//         localStorage.removeItem("token")
//         navigate('/signin')
//         return;
//       }

//   axios.post(':3000/verifyToken',{ token: toVerifyToken })
//   .then((dataToken)=>{
//         const decoded = dataToken.data.decoded
//         if (!decoded || decoded.exp < Math.floor(Date.now() / 1000)) {
//           localStorage.removeItem('token')
//           navigate("/signin")
//         }
//   }).catch((err)=>{
//     localStorage.removeItem('token')
//     navigate("/signin")
//   })
// }

 return (
    <div>
      This is dashboard
    </div>
  )
}

export default ClientDashboard