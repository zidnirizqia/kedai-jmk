// src/pages/CartPage.jsx
import React, { useEffect, useState } from "react";
import { FiPlus, FiMinus, FiX } from "react-icons/fi";
import AppShell from "../components/AppShell";
import {
  getCartApi,
  deleteCartItemApi,
  updateCartQtyApi,
} from "../api/client";

const CartPage = () => {
  const [items, setItems] = useState([]);
  const [totalHarga, setTotalHarga] = useState(0);
  const [totalSetelahKupon, setTotalSetelahKupon] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    try {
      setLoading(true);
      const data = await getCartApi();
      // struktur: { data: [...], total_harga, total_setelah_kupon, ... }
      setItems(Array.isArray(data.data) ? data.data : []);
      setTotalHarga(data.total_harga || 0);
      setTotalSetelahKupon(data.total_setelah_kupon || 0);
    } catch (err) {
      console.error(err);
      alert(err.message || "Gagal mengambil keranjang");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleIncrease = async (item) => {
    try {
      await updateCartQtyApi(item.id, item.quantity + 1);
      await loadCart();
    } catch (err) {
      console.error(err);
      alert(err.message || "Gagal menambah quantity");
    }
  };

  const handleDecrease = async (item) => {
    if (item.quantity <= 1) {
      // kalau 1 dan dikurangi, kita hapus item
      if (!window.confirm("Hapus item ini dari keranjang?")) return;
      return handleDelete(item);
    }

    try {
      await updateCartQtyApi(item.id, item.quantity - 1);
      await loadCart();
    } catch (err) {
      console.error(err);
      alert(err.message || "Gagal mengurangi quantity");
    }
  };

  const handleDelete = async (item) => {
    try {
      await deleteCartItemApi(item.id);
      await loadCart();
    } catch (err) {
      console.error(err);
      alert(err.message || "Gagal menghapus item");
    }
  };

  return (
    <AppShell title="Keranjang">
      <div className="flex flex-col h-full">
        {/* LIST ITEM */}
        <div className="flex-1 space-y-3 pb-4">
          {loading ? (
            <p className="text-xs text-slate-400">Loading keranjang...</p>
          ) : items.length === 0 ? (
            <p className="text-xs text-slate-400">
              Keranjang kamu masih kosong.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-sm px-3 py-2 flex items-center justify-between"
              >
                {/* INFO PRODUK */}
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-900">
                    {item.nama}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Rp. {item.harga?.toLocaleString("id-ID")}
                  </p>

                  {/* MINUS / QTY / PLUS */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => handleDecrease(item)}
                      className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center text-[11px] text-slate-600"
                    >
                      <FiMinus />
                    </button>
                    <span className="text-xs font-medium text-slate-900 min-w-[16px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleIncrease(item)}
                      className="w-6 h-6 rounded-full border border-emerald-500 flex items-center justify-center text-[11px] text-emerald-500"
                    >
                      <FiPlus />
                    </button>
                  </div>
                </div>

                {/* TOTAL PER ITEM + DELETE */}
                <div className="flex flex-col items-end gap-2 ml-2">
                  <span className="text-xs font-semibold text-slate-900">
                    Rp.{" "}
                    {(item.harga * item.quantity).toLocaleString("id-ID")}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[11px] text-slate-500"
                    aria-label="Hapus item"
                  >
                    <FiX />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER TOTAL + BUTTON */}
        <div className="border-t border-slate-100 pt-3 mt-auto">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-slate-500">Total :</p>
            <p className="text-sm font-semibold text-slate-900">
              Rp. {totalSetelahKupon
                ? totalSetelahKupon.toLocaleString("id-ID")
                : totalHarga.toLocaleString("id-ID")}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              className="w-full py-2 rounded-xl bg-emerald-500 text-white text-sm font-semibold"
              onClick={() => alert("Fitur kupon nanti dihubungkan ke API kupon")}
            >
              Kupon
            </button>
            <button
              type="button"
              className="w-full py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold"
              onClick={() => alert("Fitur pembayaran nanti dihubungkan ke API order")}
            >
              Pembayaran
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default CartPage;
