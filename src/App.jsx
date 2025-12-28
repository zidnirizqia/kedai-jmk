// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// AUTH PAGES
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import VerifyOtpPage from "./pages/VerifyOtpPage";

// MAIN APP PAGES (UI mobile Kedai Gen-Z)
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CouponsPage from "./pages/CouponsPage";
import HistoryPage from "./pages/HistoryPage";
import AccountPage from "./pages/AccountPage";
import IncentivePage from "./pages/IncentivePage";
import AccountCouponsPage from "./pages/AccountCouponsPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";

function App() {
  return (
    <Routes>
      {/* Auth flow */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      {/* <Route path="/verify" element={<VerifyOtpPage />} /> */}

      {/* UI mobile utama */}
      <Route path="/home" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/coupons" element={<CouponsPage />} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/incentive" element={<IncentivePage />} />
      <Route path="/account-coupons" element={<AccountCouponsPage />} />
      <Route path="/change-password" element={<ChangePasswordPage />} />

      {/* fallback kalau path tidak ditemukan */}
      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  );
}

export default App;
