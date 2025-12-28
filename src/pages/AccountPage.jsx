// src/pages/AccountPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";

const AccountPage = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem("kedai-email") || "imshuvo97@gmail.com";
  const name = localStorage.getItem("kedai-name") || "Afsar Hossen";

  const handleLogout = () => {
    localStorage.removeItem("kedai-token");
    localStorage.removeItem("kedai-email");
    localStorage.removeItem("kedai-name");
    navigate("/login");
  };

  return (
    <AppShell title="">
      <div className="flex items-center gap-3 mt-2 mb-5">
        <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-sm font-semibold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-[11px] text-slate-500">{email}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow divide-y text-sm">
        <button
          className="w-full text-left px-4 py-3 flex justify-between items-center"
          onClick={() => navigate("/incentive")}
        >
          <span>Insentif</span>
          <span>›</span>
        </button>
        <button
          className="w-full text-left px-4 py-3 flex justify-between items-center"
          onClick={() => navigate("/account-coupons")}
        >
          <span>Promo Cord</span>
          <span>›</span>
        </button>
        <button
          className="w-full text-left px-4 py-3 flex justify-between items-center"
          onClick={() => navigate("/change-password")}
        >
          <span>Ganti Password</span>
          <span>›</span>
        </button>
      </div>

      <button
        onClick={handleLogout}
        className="mt-6 w-full rounded-full bg-slate-100 py-3 text-sm text-slate-500"
      >
        Log Out
      </button>
    </AppShell>
  );
};

export default AccountPage;
