// src/pages/SignupPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff, FiCheck, FiCoffee } from "react-icons/fi";

import AuthLayout from "../components/AuthLayout";
import { Eye, EyeOff, Check } from "lucide-react";

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = () => {
    window.location.hash = "#/verify-otp";
  };

  return (
    <AuthLayout>
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-8">
            <FiCoffee className="text-4xl text-green-400" />
          </div>

          <h1 className="text-2xl font-bold text-gray-800 mb-2">Sign Up</h1>
          <p className="text-gray-500 text-sm mb-8">
            Enter your credentials to continue
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 text-sm mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Afsar Hossen Shuvo"
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-2">Email</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="imshuvo97@gmail.com"
                />
                <Check
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
                  size={20}
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              onClick={handleSignUp}
              className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-shadow"
            >
              Sing Up
            </button>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignupPage;
