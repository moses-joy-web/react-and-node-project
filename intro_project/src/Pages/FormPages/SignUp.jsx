import React, { useState } from "react";
import MainNavBar from "../../Components/Navbar/MainNavBar";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'

const SignUp = () => {
  let navigate = useNavigate();
  

  const [firstName, setfirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fileUpload, setFileUpload] = useState("");
  const [image, setImage] = useState("");
  const [imageUploadError, setImageUploadError] = useState("");
  // const [msg, setMsg] = useState("");

  const handleFileUpload = (e) => {
    let reader = new FileReader();
    let fileToBeConveted = e.target.files[0];
    reader.readAsDataURL(fileToBeConveted);

    reader.onload = () => {
      setFileUpload(reader.result);
    };
  };

  const endpoint ="https://authenticationreact-nodebackend.onrender.com/signup";
  const handleChange = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      Swal.fire({
        title: "Error",
        text: "Passwords do not match",
        icon: "error",
        draggable: true
      });
      return;
    }
    const info = { firstName, lastName, email, password, file: fileUpload };
    axios
      .post(endpoint, info)
      .then((res) => {
        console.log(res.data);
        if (res.status === 201) {
          setImage(res.data.image);
          setfirstName("");
          setlastName("");
          setemail("");
          setpassword("");
          setFileUpload("");
          Swal.fire({
            title: "Sign Up Successful",
            text: "You can now login",
            icon: "success",
            draggable: true
          });
          navigate("/signin");
        }
      })
      .catch((err) => {
        if (err.response && err.response.status === 413) {
          setImageUploadError("Image is too large. Please upload a smaller image.");
        } else {
          console.error( err);
        }
      });
  };

  return (
    <>
      <MainNavBar />
      <div className="min-h-screen flex items-center justify-center pt-12 pb-5">
        <div
          className="bg-white p-6 rounded-lg shadow-lg md:w-full md:max-w-md w-[90%]"
        >
          <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
            Sign Up
          </h2>
          <form>
            <div className="mb-4">
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700"
              >
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                placeholder="Enter your first name"
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => {
                  setfirstName(e.target.value);
                }}
                value={firstName}
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700"
              >
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                placeholder="Enter your last name"
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => {
                  setlastName(e.target.value);
                }}
                value={lastName}
              />
            </div>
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
                  setemail(e.target.value);
                }}
                value={email}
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
                  setpassword(e.target.value);
                }}
                value={password}
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700"
              >
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                }}
                value={confirmPassword}
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Upload Your image
              </label>
              <input
                type="file"
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                onChange={handleFileUpload}
              />
            </div>
            
            {imageUploadError && (
              <div className="text-red-500 text-sm mb-4">{imageUploadError}</div>
            )}
            <button
              type="submit"
              style={{ backgroundColor: "#211967" }}
              className="w-full  text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
              onClick={handleChange}
            >
              Sign Up
            </button>
          </form>
          <div className="text-center my-2 font-semibold">
            Already have an accout{" "}
            <Link to="/signin" style={{ color: "blue", textDecoration:'underline' }}>
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
