import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const [userInfo, setUserInfo] = useState('');
  const navigate = useNavigate();

  // Verify token function
  const verifyToken = () => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) {
      console.warn("No token found");
      navigate("/signin");
      return;
    }

    let toVerifyToken;
    try {
      toVerifyToken = JSON.parse(storedToken);
    } catch (error) {
      console.log("Invalid Token");
      localStorage.removeItem("token");
      navigate("/signin");
      return;
    }

    axios
      .post("https://authenticationreact-nodebackend.onrender.com/verifyToken", { token: toVerifyToken })
      .then((response) => {
        const decoded = response.data.decoded;
        if (!decoded || decoded.exp < Math.floor(Date.now() / 1000)) {
          localStorage.removeItem("token");
          navigate("/signin");
        }
      })
      .catch((err) => {
        localStorage.removeItem("token");
        navigate("/signin");
      });
  };

  const fetchUserInfo = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await axios.get("https://authenticationreact-nodebackend.onrender.com/getUserInfo", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.status === 200) {
        setUserInfo(response.data.user);
      }
    } catch (error) {
      console.error("Error fetching user info", error);
    }
  };

  // Verify token on mount and set interval
  useEffect(() => {
    verifyToken();
    fetchUserInfo();
    const interval = setInterval(verifyToken, 6000);
    return () => clearInterval(interval);
  }, [navigate]);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Sidebar */}
      <div
        className="w-full relative md:w-64 p-6 shadow-lg text-white"
        style={{ backgroundColor: "#211967", color: "#fff" }}
      >
        <h2 className="text-2xl font-bold mb-8">Dashboard</h2>
        <nav>
          <ul className="space-y-4">
            <li>
              <a href="#" className="text-white hover:text-gray-300">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="text-white hover:text-gray-300">
                Analytics
              </a>
            </li>
            <li>
              <a href="#" className="text-white hover:text-gray-300">
                Settings
              </a>
            </li>
          </ul>
        </nav>
        <button
          onClick={handleLogout}
          className="flex justify-center gap-2 bottom-0 absolute border-transparent border border-gray-100 text-white py-2 px-2 rounded-lg transition-colors"
        >
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25"
              />
            </svg>
          </span>
          <span>Logout</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome Back, {userInfo ? userInfo.fullName : "User"}!
          </h1>
          <p className="text-gray-600">Here's what's happening today.</p>
        </header>

        {/* Data Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userInfo && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <img
                src={userInfo.image}
                alt="User"
                className="w-20 h-20 rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800">
                {userInfo.fullName}
              </h3>
              <p className="text-gray-600 mt-2">{userInfo.email}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
