// src/pages/HomePage.jsx

import React, { useState, useEffect } from "react";
import { ShoppingCart, User, History, Home, Search } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import BottomNav from "../components/BottomNav";
import { FiCoffee } from "react-icons/fi";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [produk, setProduk] = useState({
    Makanan: [],
    Minuman: [],
    Dessert: [],
  });

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchProduk = async () => {
    try {
      const res = await fetch("https://api-kedai-genz.vercel.app/get-produk");
      const data = await res.json();

      setProduk({
        Makanan: data.data.Makanan || [],
        Minuman: data.data.Minuman || [],
        Dessert: data.data.Dessert || [],
      });

      setLoading(false);
    } catch (err) {
      console.log("Fetch error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduk();
  }, []);

  const addToCart = async (id_produk) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        Swal.fire({
          icon: "error",
          title: "Token tidak ditemukan",
          text: "Silakan login ulang.",
        });
        return;
      }

      const res = await fetch(
        "https://api-kedai-genz.vercel.app/auth/create-keranjang",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            id_produk: id_produk,
            quantity: 1,
          }),
        }
      );

      const data = await res.json();

      // 🔔 Jika berhasil
      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Berhasil!",
          text: data.message || "Produk berhasil ditambahkan ke keranjang.",
          timer: 1500,
          showConfirmButton: false,
        });
      }
      // ❌ Jika gagal dari API
      else {
        Swal.fire({
          icon: "error",
          title: "Gagal Menambahkan",
          text: data.message || "Terjadi kesalahan.",
        });
      }
    } catch (error) {
      console.log("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Terjadi Kesalahan",
        text: "Gagal menambahkan ke keranjang.",
      });
    }
  };

  const renderKategori = (judul, list) => (
    <div className="px-4 pt-4 pb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">{judul}</h2>

      <div className="grid grid-cols-2 gap-4">
        {list.length === 0 ? (
          <p className="text-gray-400 text-sm col-span-2">Tidak ada produk</p>
        ) : (
          list.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
            >
              <img
                src={item.gambar}
                alt={item.judul}
                className="w-full h-28 object-cover rounded-xl mb-3"
              />

              <h3 className="font-semibold text-gray-800 text-sm mb-1">
                {item.judul}
              </h3>
              <p className="text-xs text-gray-500 mb-1">{item.deskripsi}</p>

              {/* Stock & Point */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] text-gray-600">
                  Stock: <b>{item.stock}</b>
                </span>
                <span className="text-[11px] text-emerald-600">
                  Point: <b>{item.point}</b>
                </span>
              </div>

              {/* Harga + button */}
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-800">{item.harga}</span>
                <button
                  onClick={() => addToCart(item.id)}
                  className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <AuthLayout>
      <div className="min-h-screen bg-white pb-24">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 px-4 pb-4 pt-6 shadow-sm">
          {/* LOGO + TITLE */}
          <div className="flex flex-col items-center mb-6">
            <FiCoffee className="text-4xl text-green-500 mb-1" />
            <span className="text-sm font-semibold text-gray-600">
              Kedai Gen-Z
            </span>
          </div>

          {/* SEARCH + FILTER */}
          <div className="flex items-center gap-3">
            {/* SEARCH BOX */}
            <div className="flex items-center bg-gray-100 rounded-xl flex-1 px-3 py-2">
              <Search size={18} className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent w-full text-sm outline-none"
              />
            </div>
          </div>
        </div>

        {loading && (
          <div className="text-center py-10 text-gray-500">Loading...</div>
        )}

        {!loading && (
          <>
            {renderKategori("Makanan", produk.Makanan)}
            {renderKategori("Minuman", produk.Minuman)}
            {renderKategori("Dessert", produk.Dessert)}
          </>
        )}

        {/* Bottom Menu */}
        <BottomNav />

        {/* Floating Cart */}
        <button
          onClick={() => navigate("/cart")}
          className="fixed bottom-20 right-4 w-14 h-14 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg"
        >
          <ShoppingCart size={24} />
        </button>
      </div>
    </AuthLayout>
  );
};

export default HomePage;