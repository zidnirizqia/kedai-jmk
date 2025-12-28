// src/pages/ChangePasswordPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import AppShell from "../components/AppShell";
import { updatePasswordApi } from "../api/client";

const ChangePasswordPage = () => {
  const navigate = useNavigate();
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const Field = ({ label, value, onChange }) => (
    <div className="space-y-1">
      <label className="text-xs text-slate-500">{label}</label>
      <div className="flex items-center border-b border-slate-300 focus-within:border-emerald-500">
        <input
          type={show ? "text" : "password"}
          className="w-full bg-transparent outline-none text-sm py-2"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter your password"
        />
        <button
          type="button"
          className="p-2 text-slate-400"
          onClick={() => setShow((v) => !v)}
        >
          {show ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>
    </div>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      setMsg("Konfirmasi password tidak sama");
      return;
    }
    setMsg("");
    setLoading(true);
    try {
      await updatePasswordApi({
        old_password: oldPass,
        new_password: newPass,
        confirm_new_password: confirmPass,
      });
      setMsg("Password berhasil diubah");
      setTimeout(() => navigate("/account"), 1000);
    } catch (err) {
      setMsg(err.message || "Gagal mengubah password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell showBack onBack={() => navigate(-1)} title="">
      <h1 className="text-base font-semibold mb-4 mt-2">Ganti password</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Field label="Password Lama" value={oldPass} onChange={setOldPass} />
        <Field label="Password Baru" value={newPass} onChange={setNewPass} />
        <Field
          label="Konfirmasi Password"
          value={confirmPass}
          onChange={setConfirmPass}
        />

        {msg && (
          <p
            className={`text-[11px] ${
              msg.includes("berhasil") ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {msg}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-emerald-500 py-3 text-sm font-semibold text-white mt-2"
        >
          {loading ? "Loading..." : "Konfirmasi"}
        </button>
      </form>
    </AppShell>
  );
};

export default ChangePasswordPage;
