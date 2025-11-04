import React, { useState } from "react";
import MainNavBar from "../../Components/Navbar/MainNavBar";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'


const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const endpoint = "https://authenticationreact-nodebackend.onrender.com/login";
  const handleChange = (e) => {
    e.preventDefault();
    setLoading(true);
    const userLogin = { email, password };
    axios
      .post(endpoint, userLogin)
      .then((res) => {
        console.log(res.data);
        let token = res.data.token;
        if (token) {
          console.log(token, res.data);
          localStorage.setItem("token", JSON.stringify(token));
          setMsg(res.data.message);
          navigate("/dashboard");
        } else {
          setMsg("Login failed, no token received");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        if (err.response && err.response.status === 401) {
          Swal.fire({
            title: "Error",
            text: "Email or password it does't march",
            icon: "error",
            draggable: true
          });
        } else {
          alert("Login failed, please try again");
        }
        setMsg("Login failed, please try again");
        setLoading(false);
      });
  };
  return (
    <>
      <MainNavBar />
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#211967" }}
      >
        <div className="bg-white p-6 rounded-lg shadow-lg md:w-full md:max-w-md w-[90%]">
          <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
            Login
          </h2>
          <form onSubmit={handleChange}>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                value={email}
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                value={password}
                required
              />
            </div>
            <button
              style={{ backgroundColor: "#211967" }}
              type="submit"
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
              disabled={loading}
            >
              {loading ? "loading...": "Login"}
            </button>
          </form>
          <div className="text-center py-2 font-semibold">
            Don't have an account  {" "}
            <Link to="/signup" style={{ color: "blue", textDecoration:'underline' }}>
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;