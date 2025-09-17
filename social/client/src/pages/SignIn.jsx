import React, { useState } from "react";
import { Sword, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { signIn } from "../apiCalls/authCalls.js";
import {useNavigate} from "react-router-dom"
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice.js";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    userName: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    // Handle sign in logic here
    if (!formData.userName || !formData.password) {
      alert("Both fields are required");
      return;
    }

    const user = {
      userName: formData.userName,
      password: formData.password,
    };

    try {
      const response = await signIn(user);
      console.log("Sign In Successful: ", response);
      setFormData({
        userName: "",
        password: "",
      });
      // alert("Sign in successful! Welcome back.");
      // window.location.href = "/";
      dispatch(setUserData(response))
      navigate("/home")
    } catch (error) {
      alert("Sign in failed. Please check your credentials.");
    }

    console.log("Sign in attempt:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black text-white flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-red-500 rotate-45"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-red-500 rotate-12"></div>
        <div className="absolute top-1/2 right-1/6 w-32 h-32 border border-red-500 rotate-45"></div>
      </div>

      {/* Back to Landing */}
      <button
        onClick={() => (window.location.href = "/")}
        className="absolute top-6 left-6 flex items-center space-x-2 text-red-500 hover:text-red-400 transition-colors duration-300 z-10"
      >
        <Sword className="w-6 h-6" />
        <span>Shadow Network</span>
      </button>

      <div className="relative z-10 w-full max-w-md mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center border border-red-500">
              <Lock className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
            Welcome Back, Assassin
          </h1>
          <p className="text-gray-400">Enter the shadows once more</p>
        </div>

        {/* Sign In Form */}
        <div className="space-y-6">
          <div className="space-y-4">
            {/* Email Field */}
            <div className="relative">
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Assassin Name
              </label>
              <div className="relative">
                <Sword className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-500" />
                <input
                  type="text"
                  id="userName"
                  name="userName"
                  value={formData.userName}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-red-900/50 pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:bg-black/70 transition-all duration-300 hover:border-red-600"
                  placeholder="Know thyself"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="relative">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Secret Phrase
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-red-900/50 pl-10 pr-12 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:bg-black/70 transition-all duration-300 hover:border-red-600"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 hover:text-red-400 transition-colors duration-200"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="text-right">
            <button
              type="button"
              onClick={() => (window.location.href = "/forgot-password")}
              className="text-red-500 hover:text-red-400 text-sm transition-colors duration-300 hover:underline"
            >
              Lost your way in the shadows?
            </button>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-red-500/25 border border-red-500"
          >
            Enter the Shadows
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-red-900/50"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-gray-900 px-3 text-gray-400">or</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-gray-400">
              New to the brotherhood?{" "}
              <button
                type="button"
                onClick={() => (window.location.href = "/sign-up")}
                className="text-red-500 hover:text-red-400 font-medium transition-colors duration-300 hover:underline"
              >
                Join the Network
              </button>
            </p>
          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p className="italic">"Nothing is true, everything is permitted"</p>
          <p className="mt-1">By entering, you swear allegiance to the creed</p>
        </div>
      </div>
    </div>
  );
};
export default SignIn;
