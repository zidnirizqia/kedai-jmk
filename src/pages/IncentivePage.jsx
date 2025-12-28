// src/pages/IncentivePage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";

const IncentivePage = () => {
  const navigate = useNavigate();
  return (
    <AppShell showBack onBack={() => navigate(-1)} title="Insentif">
      <div className="mt-4 bg-white rounded-2xl shadow p-4 text-xs">
        <p className="text-[11px] text-slate-500 mb-1">Current Incentive</p>
        <p className="text-2xl font-bold">1050</p>
        <p className="text-[11px] text-slate-400">Points</p>
      </div>

      <div className="mt-4 bg-white rounded-2xl shadow p-4 text-xs space-y-3">
        <div className="flex justify-between">
          <span>Bronze</span>
          <span>0</span>
        </div>
        <div className="flex justify-between">
          <span>Silver</span>
          <span>500</span>
        </div>
        <div className="flex justify-between">
          <span>Platinum</span>
          <span>1000</span>
        </div>
      </div>
    </AppShell>
  );
};

export default IncentivePage;
