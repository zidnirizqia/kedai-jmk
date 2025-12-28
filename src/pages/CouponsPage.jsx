// src/pages/CouponsPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import { getCouponsApi, applyCouponApi } from "../api/client";

const DUMMY_USED = [
  {
    id: "used-1",
    code: "DISKON10",
    deskripsi: "Contoh kupon yang sudah digunakan",
    kupon_type: "diskon",
    potongan: 10,
    minimal_pembelian: 20000,
  },
  {
    id: "used-2",
    code: "GRATISONGKIR",
    deskripsi: "Gratis ongkir (dummy)",
    kupon_type: "potongan_rupiah",
    potongan: 5000,
    minimal_pembelian: 30000,
  },
];

const CouponsPage = () => {
  const navigate = useNavigate();

  const [coupons, setCoupons] = useState([]);
  const [insentif, setInsentif] = useState("");
  const [poin, setPoin] = useState(0);
  const [poinMax, setPoinMax] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [usedCoupons, setUsedCoupons] = useState(DUMMY_USED);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setErrorMsg("");

      try {
        const kuponRes = await getCouponsApi();
        // struktur: { insentif, kupon: [...], poin, poin_max, message }
        setCoupons(kuponRes.kupon || kuponRes.data || []);
        setInsentif(kuponRes.insentif || "");
        setPoin(kuponRes.poin || 0);
        setPoinMax(kuponRes.poin_max || 0);
      } catch (err) {
        console.error(err);
        setErrorMsg(err.message || "Gagal memuat kupon");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleUseCoupon = async (coupon) => {
    const kode =
      coupon.code ||
      coupon.kode_kupon ||
      coupon.kode ||
      coupon.nama ||
      "";

    if (!kode) {
      alert("Kode kupon tidak ditemukan.");
      return;
    }

    try {
      await applyCouponApi({
        kode_kupon: kode,
      });

      alert("Kupon berhasil digunakan.");
      navigate("/cart", { replace: true });
    } catch (err) {
      console.error(err);
      alert(err.message || "Gagal menggunakan kupon");
    }
  };

  const normalize = (v) => (v || "").toString().toLowerCase().trim();

  const filteredCoupons = useMemo(() => {
    if (!search) return coupons;
    const key = normalize(search);
    return coupons.filter((c) => {
      const name =
        c.code || c.nama_kupon || c.nama || c.title || c.kode_kupon;
      const desc = c.deskripsi || c.description || c.keterangan || "";
      return (
        normalize(name).includes(key) || normalize(desc).includes(key)
      );
    });
  }, [coupons, search]);

  const formatPotongan = (coupon) => {
    if (coupon.kupon_type === "potongan_rupiah") {
      return coupon.potongan
        ? `Potongan Rp${coupon.potongan.toLocaleString("id-ID")}`
        : "Potongan Rupiah";
    }
    if (coupon.kupon_type === "diskon") {
      return coupon.potongan ? `Diskon ${coupon.potongan}%` : "Diskon";
    }
    if (coupon.potongan) {
      return `Diskon ${coupon.potongan}%`;
    }
    return coupon.insentif ? `Insentif: ${coupon.insentif}` : "Kupon";
  };

  return (
    <AppShell title="Kupon">
      <main className="flex-1 px-5 py-4 overflow-y-auto">
        <div className="w-full space-y-5">
          {/* header insentif & poin */}
          <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-white p-4 shadow-sm border border-emerald-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-500">Insentif</p>
                <p className="text-sm font-semibold text-slate-900 capitalize">
                  {insentif || "-"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-slate-500">Poin</p>
                <p className="text-sm font-semibold text-emerald-600">
                  {poin}/{poinMax || 100}
                </p>
              </div>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-emerald-500"
                style={{
                  width: `${poinMax ? Math.min(100, (poin / poinMax) * 100) : 0}%`,
                }}
              />
            </div>
          </div>

          {/* Search */}
          <div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-700 outline-none placeholder:text-slate-400"
              placeholder="Cari kupon (kode / deskripsi)"
            />
          </div>

          {loading && (
            <p className="text-xs text-slate-400">Loading kupon...</p>
          )}

          {errorMsg && (
            <p className="text-xs text-red-500 mb-1">{errorMsg}</p>
          )}

          {!loading && !errorMsg && filteredCoupons.length === 0 && (
            <p className="text-xs text-slate-400">
              {search
                ? "Tidak ada kupon yang cocok dengan pencarian."
                : "Tidak ada kupon tersedia."}
            </p>
          )}

          <div className="flex flex-col gap-3">
            {filteredCoupons.map((coupon) => (
              <button
                key={coupon.id}
                type="button"
                onClick={() => handleUseCoupon(coupon)}
                className="relative w-full flex items-center justify-between rounded-3xl bg-white px-4 py-3 text-left shadow-[0_8px_30px_rgba(0,0,0,0.04)] active:scale-[0.99] transition"
              >
                <div className="absolute inset-y-2 left-1 w-1 rounded-full bg-emerald-400/80" />
                <div className="flex-1 pl-3 pr-3">
                  <p className="text-xs font-semibold text-slate-900">
                    {coupon.code ||
                      coupon.kode_kupon ||
                      coupon.kode ||
                      coupon.nama_kupon ||
                      coupon.nama ||
                      coupon.title ||
                      "Kupon"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-emerald-600 font-semibold">
                    {formatPotongan(coupon)}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500 leading-relaxed line-clamp-2">
                    {coupon.deskripsi ||
                      coupon.description ||
                      coupon.keterangan ||
                      "-"}
                  </p>
                  {coupon.minimal_pembelian ? (
                    <p className="mt-1 text-[10px] text-slate-400">
                      Min. pembelian Rp
                      {coupon.minimal_pembelian.toLocaleString("id-ID")}
                    </p>
                  ) : null}
                </div>
                <span className="ml-2 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-semibold text-white shadow-sm">
                  Gunakan
                </span>
              </button>
            ))}
          </div>

          {/* Kupon yang sudah digunakan (dummy) */}
          <section className="space-y-2 pt-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Kupon yang sudah digunakan
            </h2>
            <div className="flex flex-col gap-2">
              {usedCoupons.map((coupon) => (
                <div
                  key={`used-${coupon.id}`}
                  className="flex items-center justify-between rounded-3xl border border-slate-100 bg-slate-50 px-4 py-2"
                >
                  <div className="flex-1 pr-3">
                    <p className="text-[11px] font-semibold text-slate-700">
                      {coupon.code ||
                        coupon.kode_kupon ||
                        coupon.kode ||
                        coupon.nama_kupon ||
                        coupon.nama ||
                        "Kupon"}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-500 leading-relaxed line-clamp-1">
                      {formatPotongan(coupon)}
                      {coupon.minimal_pembelian
                        ? ` · Min. Rp${coupon.minimal_pembelian.toLocaleString("id-ID")}`
                        : ""}
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-200 px-3 py-1 text-[10px] font-medium text-slate-600">
                    Sudah digunakan
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </AppShell>
  );
};

export default CouponsPage;
