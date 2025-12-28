// src/pages/AccountCouponsPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import { getCouponsApi } from "../api/client";

const AccountCouponsPage = () => {
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getCouponsApi();
        setCoupons(data.data || data.coupons || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <AppShell showBack onBack={() => navigate(-1)} title="">
      <div className="flex items-center bg-slate-100 rounded-full px-3 py-2 text-xs text-slate-500 mb-4 mt-2">
        <input
          className="flex-1 bg-transparent outline-none"
          placeholder="Search"
        />
      </div>

      <div className="space-y-2 pb-4">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-xl shadow px-3 py-3 text-[11px]"
          >
            <p className="font-semibold mb-1">
              {c.name || "Organic Bananas"}
            </p>
            <p className="text-slate-400 line-clamp-2">
              {c.description ||
                "Makanan yang dibalur asihjsihasjhajshjsjajsj sjjjjjjkkkkkkkkkkkkkkk"}
            </p>
          </div>
        ))}
      </div>
    </AppShell>
  );
};

export default AccountCouponsPage;
