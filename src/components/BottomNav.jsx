// src/components/BottomNav.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { FiHome, FiClock, FiUser } from "react-icons/fi";

const BottomNav = () => {
  const baseClass =
    "flex flex-col items-center justify-center flex-1 py-2 text-[11px]";
  return (
    <nav className="h-14 flex bg-white shadow-[0_-2px_12px_rgba(0,0,0,0.08)] rounded-t-2xl">
      <NavLink
        to="/home"
        className={({ isActive }) =>
          `${baseClass} ${isActive ? "text-emerald-500" : "text-slate-400"}`
        }
      >
        <FiHome className="text-lg" />
        <span>Home</span>
      </NavLink>
      <NavLink
        to="/history"
        className={({ isActive }) =>
          `${baseClass} ${isActive ? "text-emerald-500" : "text-slate-400"}`
        }
      >
        <FiClock className="text-lg" />
        <span>History</span>
      </NavLink>
      <NavLink
        to="/account"
        className={({ isActive }) =>
          `${baseClass} ${isActive ? "text-emerald-500" : "text-slate-400"}`
        }
      >
        <FiUser className="text-lg" />
        <span>Akun</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
