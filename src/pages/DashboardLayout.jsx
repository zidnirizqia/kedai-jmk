// src/pages/DashboardLayout.jsx
import React from "react";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
      <div className="bg-slate-900/70 rounded-2xl px-8 py-6 shadow-xl">
        <h1 className="text-xl font-semibold mb-2">Dashboard Kedai Genz</h1>
        <p className="text-sm text-slate-300">
          Nanti di sini kita isi data User, Produk, Keranjang, Order, Kupon dari
          API.
        </p>
      </div>
    </div>
  );
};

export default DashboardLayout;
