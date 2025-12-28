// src/components/AppShell.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiClock, FiUser } from "react-icons/fi";

const AppShell = ({ title, children }) => {
  const location = useLocation();
  const path = location.pathname;

  const isHome = path.startsWith("/home");
  const isHistory = path.startsWith("/history");
  const isAccount = path.startsWith("/account");

  return (
    <div className="min-h-screen w-full bg-slate-50">
      {/* Container utama – mobile first, tapi tetap enak di desktop */}
      <div className="mx-auto flex min-h-screen max-w-md flex-col bg-white">
        {/* ===== HEADER SEDERHANA (tanpa icon) ===== */}
        {title && (
          <header className="pt-4 pb-2 px-5 flex items-center">
            <p className="text-[11px] text-slate-500">{title}</p>
          </header>
        )}

        {/* ===== BODY (scrollable content) ===== */}
        <main className="flex-1 px-4 pb-20 pt-1 overflow-y-auto">
          {children}
        </main>

        {/* tanpa bottom nav (Home / History / Akun) sesuai permintaan */}
      </div>
    </div>
  );
};

export default AppShell;
