// src/pages/HistoryPage.jsx
import React, { useEffect, useState } from "react";
import AppShell from "../components/AppShell";
import { getOrdersApi } from "../api/client";

const HistoryPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getOrdersApi();
        setOrders(data.data || data.orders || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <AppShell title="Kedai Gen-Z">
      <div className="mt-2 space-y-3 pb-4">
        {orders.map((ord) => (
          <div
            key={ord.id}
            className="bg-white rounded-2xl shadow px-3 py-3 text-[11px]"
          >
            <p className="mb-1">
              Antrian : {ord.queue_number ?? ord.queue ?? 0}{" "}
              <span className="ml-4">
                {ord.status ?? "pending"}
              </span>
            </p>
            {(ord.items || []).map((it, idx) => (
              <p key={idx}>
                {it.name || "Organic Bananas"} {it.quantity || 1}{" "}
                <span className="float-right">
                  Rp.{" "}
                  {(it.price || 400000).toLocaleString("id-ID", {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </p>
            ))}
            <p className="mt-2">
              Total :{" "}
              <span className="float-right">
                Rp.{" "}
                {(ord.total || 400000).toLocaleString("id-ID", {
                  maximumFractionDigits: 0,
                })}
              </span>
            </p>
          </div>
        ))}
      </div>
    </AppShell>
  );
};

export default HistoryPage;
