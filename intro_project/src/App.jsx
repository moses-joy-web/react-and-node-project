import React, { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AboutPage from './Pages/Abouts/AboutPage'
import HomePage from './Pages/Home/HomePage'
import ProductPage from './Pages/Products/ProductPage'
import SignUp from './Pages/FormPages/SignUp'
import SignIn from './Pages/FormPages/SignIn'
import NotFound from './Components/NotFound/NotFound'
import Layout from './Components/Client/Layout/Layout'
import ClientDashboard from './Components/Client/ClientDashboard/ClientDashboard'
import AdminSignIn from './Components/AdminSection/AdminForm/AdminSignIn'
import AdminDashboard from './Components/AdminSection/AdminDashboard/AdminDashboard'
import Categories from './Pages/Category/Categories'
import Dashboard from './Components/Dashboard/Dashboard'
import NotConnected from './Components/NotConnect/NotConnected'
import LandingPageLoader from './Components/Loader/LandingPageLoader'


const App = () => {
   const [isLoading, setisLoading] = useState(false)

  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    showTemporaryStatus("Connected to the internet", true);
    showTemporaryStatus("Connecting to the internet", false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
  const showTemporaryStatus = (message, online) => {
    setShowStatus({ message, online });
    setTimeout(() => setShowStatus(false), 3000);
  };

  useEffect(() => {
        setisLoading()
        setTimeout(() => {
          setisLoading(true)
        }, [3000]);
    }, [])


  return (
    <>
     {showStatus && (
        <div
          className={`fixed top-4 right-4 p-3 rounded-lg shadow-lg text-white ${
            showStatus.online ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {showStatus.message}
        </div>
      )}
      {
        isOnline
        ?
       ( 
          !isLoading ? <LandingPageLoader /> : 
          <Routes>
          <Route path='/' element={<HomePage />}/>
          <Route path='/about' element={<AboutPage />}/>
          <Route path='/dashboard' element={<Dashboard />}/>
          <Route path='/product' element={<ProductPage />}>
           <Route path='/product/:id' element={<Categories />} />
          </Route>
          <Route path='/signup' element={<SignUp />} />
          <Route path='/signin' element={<SignIn />} />
          <Route path='*' element={<NotFound />} />
          <Route path='/client' element={<Layout />}>
          <Route path='/client/dashboard' element={<ClientDashboard />} />
          </Route>
          <Route path='/admin' element={<AdminSignIn/>}>
            <Route path='/admin/dashboard' element={<AdminDashboard />}/>
          </Route>
      </Routes>
        )
        :
        (
          <NotConnected />
        )
      }
     
    </>
  )
}

export default App