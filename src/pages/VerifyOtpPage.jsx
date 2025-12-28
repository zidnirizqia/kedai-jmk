// src/pages/VerifyOtpPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";

const VerifyOtpPage = () => {
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [regData, setRegData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("kedai-pending-register");
    if (!raw) {
      // kalau belum register, balik ke signup
      navigate("/signup");
      return;
    }
    const parsed = JSON.parse(raw);
    console.log("PENDING REGISTER DATA:", parsed);
    setRegData(parsed);
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!regData) return;

    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      // bangun body persis seperti Postman
      const body = {
        email: regData.encEmail,          // encrypted email dari register
        code: code.trim(),                // kode OTP yang kamu masukkan
        name: regData.name,               // nama
        password: regData.hashPassword,   // hash dari register -> field "password"
      };

      console.log("VALIDATE-OTP BODY:", body);

      const res = await fetch(
        "https://api-kedai-genz.vercel.app/validate-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        }
      );

      const data = await res.json();
      console.log("VALIDATE-OTP RESPONSE:", data);

      if (!res.ok) {
        throw new Error(data.message || "Validasi OTP gagal");
      }

      setSuccessMsg(data.message || "Akun berhasil diverifikasi");

      // bersihkan pending data & arahkan ke login
      localStorage.removeItem("kedai-pending-register");
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "Data tidak valid");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-900">
          Enter your 4-digit code
        </h1>
        <p className="text-xs text-slate-500 mt-1">Code</p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* INPUT KODE */}
        <div>
          <input
            type="text"
            maxLength={6} // OTP backend 6 digit (sesuai contoh "415247")
            className="w-full bg-transparent border-b border-slate-300 focus:outline-none focus:border-emerald-500 text-sm py-2 tracking-[0.4em]"
            placeholder="- - - -"
            value={code}
            onChange={(e) =>
              setCode(e.target.value.replace(/\D/g, "")) // hanya angka
            }
          />
        </div>

        {/* RESEND */}
        <button
          type="button"
          className="px-4 py-1 rounded-md bg-slate-900 text-[11px] text-emerald-300"
          onClick={() =>
            alert(
              "Resend code masih dummy di FE. Kode baru tetap dikirim dari backend / service email."
            )
          }
        >
          Resend Code
        </button>

        {/* ERROR / SUCCESS */}
        {errorMsg && (
          <p className="text-[11px] text-red-500 text-center">{errorMsg}</p>
        )}
        {successMsg && (
          <p className="text-[11px] text-emerald-600 text-center">
            {successMsg}
          </p>
        )}

        {/* BUTTON NEXT */}
        <div className="flex justify-end mt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-md active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="text-xs text-white">...</span>
            ) : (
              <FiArrowRight className="text-xl text-white" />
            )}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
};

export default VerifyOtpPage;
