import React, { useState } from "react";
import { Sword, Eye, EyeOff, Lock, Mail, User, Shield } from "lucide-react";
import {signUp} from "../apiCalls/authCalls.js"
import {useNavigate} from "react-router-dom"


const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    userName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async() => {
    // Handle sign up logic here
    if (!formData.name || !formData.userName || !formData.email || !formData.password) {
      alert("All fields are required");
      return;
    }

    if (formData.password.length < 6) {
      alert("Secret phrase must be at least 6 characters");
      return;
    }

    const user = {
      name: formData.name,
      userName: formData.userName,
      email: formData.email,
      password: formData.password,
    }

    try{
      const response = await signUp(user)
      console.log("Sign Up Successful: ",response);
      setFormData({
        name: "",
        userName: "",
        email: "",
        password: "",
      })
      alert("Sign up successful! You can now sign in.");
      navigate("/home")
      // window.location.href = "/sign-in";
    }catch(error){
      console.error("Sign Up Failed: ",error);
      alert(error.message || "Sign up failed. Please try again.");
    }

    console.log("Sign up attempt:", formData);

  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black text-white flex items-center justify-center relative overflow-hidden py-8">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-1/4 w-64 h-64 border border-red-500 rotate-45"></div>
        <div className="absolute bottom-20 right-1/4 w-48 h-48 border border-red-500 rotate-12"></div>
        <div className="absolute top-1/2 right-1/6 w-32 h-32 border border-red-500 rotate-45"></div>
        <div className="absolute bottom-1/3 left-1/6 w-24 h-24 border border-red-500 rotate-12"></div>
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
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
            Join the Brotherhood
          </h1>
          <p className="text-gray-400">Begin your journey in the shadows</p>
        </div>

        {/* Sign Up Form */}
        <div className="space-y-6">
          <div className="space-y-4">
            {/* Name Field */}
            <div className="relative">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                True Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-500" />
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-red-900/50 pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:bg-black/70 transition-all duration-300 hover:border-red-600"
                  placeholder="Enter your real name"
                  required
                />
              </div>
            </div>

            {/* Username Field */}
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
                  placeholder="Choose your assassin name"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="relative">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Contact Scroll (Email)
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-500" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-red-900/50 pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:bg-black/70 transition-all duration-300 hover:border-red-600"
                  placeholder="Enter your email"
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
                  placeholder="Create a secret phrase"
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
              <p className="text-xs text-gray-500 mt-1">
                At least 6 characters
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-red-500/25 border border-red-500"
          >
            Join the Brotherhood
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

          {/* Sign In Link */}
          <div className="text-center">
            <p className="text-gray-400">
              Already part of the creed?{" "}
              <button
                type="button"
                onClick={() => (window.location.href = "/sign-in")}
                className="text-red-500 hover:text-red-400 font-medium transition-colors duration-300 hover:underline"
              >
                Enter the Shadows
              </button>
            </p>
          </div>
        </div>

        {/* Terms and Footer */}
        <div className="mt-8 text-center text-xs text-gray-500 space-y-2">
          <p className="italic">"We work in the dark to serve the light"</p>
          <p>
            By joining, you accept the sacred oath and pledge your loyalty to
            the brotherhood
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
