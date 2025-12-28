// LoginPage.jsx
import { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import { Eye, EyeOff } from "lucide-react";

import { FiCoffee } from "react-icons/fi";

import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/home");
  };

  const handleSignUp = () => {
    navigate("/signup");
  };

  return (
    <AuthLayout>
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-8">
            <FiCoffee className="text-4xl text-green-400" />
          </div>

          <h1 className="text-2xl font-bold text-gray-800 mb-2">Loging</h1>
          <p className="text-gray-500 text-sm mb-8">
            Enter your emails and password
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 text-sm mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="imshuvo97@gmail.com"
              />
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

            <div className="text-right">
              <button
                type="button"
                className="text-sm text-gray-400 hover:text-gray-600"
              >
                Lupa Password?
              </button>
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-shadow"
            >
              Log In
            </button>

            <p className="text-center text-sm text-gray-600">
              Tidak Punya Akun?{" "}
              <button
                type="button"
                onClick={handleSignUp}
                className="text-green-500 font-medium hover:underline"
              >
                Singup
              </button>
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
