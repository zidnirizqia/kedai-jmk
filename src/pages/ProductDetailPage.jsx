// src/pages/ProductDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppShell from "../components/AppShell";
import { getProductDetailApi, addToCartApi } from "../api/client";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getProductDetailApi(id);
        // API mengembalikan { data: { id, judul, gambar, deskripsi, kategori, harga, point, stock }, message }
        setProduct(data.data || data.product || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleAdd = async () => {
    try {
      // backend contoh payload: { produk_id, quantity, meja }
      await addToCartApi({ produk_id: product.id, quantity: 1 });
      navigate("/cart");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <AppShell showBack onBack={() => navigate(-1)} title="">
        <p className="text-xs text-slate-400">Loading...</p>
      </AppShell>
    );
  }

  if (!product) {
    return (
      <AppShell showBack onBack={() => navigate(-1)} title="">
        <p className="text-xs text-red-500">Produk tidak ditemukan</p>
      </AppShell>
    );
  }

  // Mapping field API -> UI
  const productName = product.judul || product.name || "Apple La Coronia";
  const imageSrc =
    product.gambar ||
    product.image_url ||
    product.image ||
    "https://images.unsplash.com/photo-1571047399553-855e192919b7?auto=format&fit=crop&w=600&q=60";

  return (
    <AppShell showBack onBack={() => navigate(-1)} title="">
      <div className="relative mx-auto flex h-full w-full max-w-sm flex-col bg-white">
        {/* konten scrollable */}
        <div className="flex-1 overflow-y-auto pb-32">
          {/* gambar header penuh, diperbesar */}
          <div className="h-72 w-full overflow-hidden rounded-b-3xl bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center px-10 pt-4">
            <img
              src={imageSrc}
              alt={productName}
              className="h-full w-full object-contain"
            />
          </div>

          {/* detail produk – disusun persis seperti layout contoh */}
          <div className="px-5 pt-6">
            {/* nama produk */}
            <h1 className="text-lg font-semibold text-slate-900 mb-4">
              {productName}
            </h1>

            {/* baris Point dan harga */}
            <div className="mb-5 flex items-center justify-between">
              <p className="text-[11px] text-slate-500">
                Point:{" "}
                <span className="font-semibold">{product.point ?? 25}</span>
              </p>
              <span className="text-base font-semibold text-slate-900">
                {product.harga ||
                  (product.price !== undefined
                    ? `$${product.price.toFixed(2)}`
                    : "$4.99")}
              </span>
            </div>

            {/* garis pemisah + judul Product Detail + deskripsi */}
            <div className="border-t border-slate-100 pt-3">
              <h2 className="text-xs font-semibold text-slate-800">
                Product Detail
              </h2>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                {product.deskripsi ||
                  product.description ||
                  "Apples are nutritious. Apples may be good for weight loss. Apples may be good for your heart, as part of a healthful and varied diet."}
              </p>
            </div>
          </div>
        </div>

        {/* keranjang mengambang */}
        <button className="fixed bottom-24 right-8 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg shadow-emerald-100">
          <span role="img" aria-label="cart" className="text-lg">
            🛒
          </span>
        </button>

        {/* tombol Add To Basket menempel di bawah */}
        <div className="fixed bottom-4 left-1/2 z-10 w-full max-w-sm -translate-x-1/2 px-4">
          <button
            onClick={handleAdd}
            className="w-full rounded-full bg-emerald-500 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-600"
          >
            Add To Basket
          </button>
        </div>
      </div>
    </AppShell>
  );
};

export default ProductDetailPage;
