// src/components/ProductCard.jsx
import React from "react";
import { FiPlus } from "react-icons/fi";

const ProductCard = ({ item, onClick, onAdd }) => {
  // field di API
  const name = item.judul || "Nama Produk";
  const description = item.deskripsi || "Deskripsi produk";
  const priceLabel = item.harga || "Rp. 0";

  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md p-3 flex flex-col gap-2 text-left active:scale-[0.99] transition"
    >
      {/* IMAGE */}
      <div className="h-20 rounded-xl bg-emerald-50 flex items-center justify-center overflow-hidden">
        {item.gambar ? (
          <img
            src={item.gambar}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-4xl">🍛</span>
        )}
      </div>

      {/* TEXT */}
      <div className="flex-1">
        <p className="text-xs font-semibold text-slate-900 line-clamp-1">
          {name}
        </p>
        <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
          {description}
        </p>
      </div>

      {/* PRICE & ADD BTN */}
      <div className="flex items-center justify-between mt-1">
        <span className="text-xs font-semibold text-slate-900">
          {priceLabel}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAdd?.();
          }}
          className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center shadow-sm"
        >
          <FiPlus className="text-white text-sm" />
        </button>
      </div>
    </button>
  );
};

export default ProductCard;
