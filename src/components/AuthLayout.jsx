// src/components/AuthLayout.jsx
import React from "react";
import { FiCoffee } from "react-icons/fi";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen">
      {/* DESKTOP → tampilkan warning */}
      <div className="hidden lg:flex min-h-screen items-center justify-center">
        <DesktopWarning />
      </div>

      {/* MOBILE → tampilkan children apa adanya */}
      <div className="lg:hidden">{children}</div>
    </div>
  );
}

const DesktopWarning = () => (
  <div className="text-center max-w-md mx-auto">
    <div className="bg-white rounded-3xl p-8 shadow-lg">
      <div className="flex items-center justify-center mx-auto mb-6">
        <FiCoffee className="text-5xl text-green-400" />
      </div>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Kedai Gen-Z</h1>
      <p className="text-lg text-gray-600 mb-2">
        Halaman Tidak Tersedia di Desktop
      </p>
      <p className="text-sm text-gray-500">
        Silakan buka aplikasi ini melalui perangkat mobile untuk pengalaman
        terbaik.
      </p>
    </div>
  </div>
);
