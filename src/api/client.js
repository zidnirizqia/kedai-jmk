// src/api/client.js
const BASE_URL = "https://api-kedai-genz.vercel.app";

// helper: baca JSON + lempar error kalau status bukan 2xx
// dibuat lebih defensif kalau backend mengembalikan HTML / teks (mis. 404 page not found)
async function handleResponse(res) {
  let data = null;

  const contentType = res.headers.get("content-type") || "";

  try {
    if (contentType.includes("application/json")) {
      data = await res.json();
    } else {
      const text = await res.text();
      try {
        data = JSON.parse(text);
      } catch {
        data = { raw: text };
      }
    }
  } catch (e) {
    // kalau parsing gagal total, tetap lanjut supaya bisa lempar error status
    data = null;
  }

  if (!res.ok) {
    const statusInfo = res.status ? ` (${res.status})` : "";
    const message =
      (data && data.message) ||
      (typeof data === "string" && data) ||
      `Request gagal${statusInfo}`;
    throw new Error(message);
  }

  return data ?? {};
}

// helper: header Authorization kalau kamu simpan token di localStorage
function authHeaders() {
  const token = localStorage.getItem("token");
  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
}

/* =====================================
 * USER / AUTH (sesuai koleksi Postman)
 * ===================================== */

// POST /register
export async function registerApi(payload) {
  // { name, email, password }
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// POST /validate-otp
export async function validateOtpApi(payload) {
  // { email (encrypted), code, name, password (hash) }
  const res = await fetch(`${BASE_URL}/validate-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// POST /login
export async function loginApi(payload) {
  // { email, password }
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// POST /lupa-password
export async function forgotPasswordApi(payload) {
  // { email }
  const res = await fetch(`${BASE_URL}/lupa-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// POST /validate-lupa-password
export async function validateForgotPasswordApi(payload) {
  // { email (encrypted), code, new_password, confirm_new_password }
  const res = await fetch(`${BASE_URL}/validate-lupa-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// PUT /auth/update-password
export async function updatePasswordApi(payload) {
  // { old_password, new_password, confirm_new_password }
  const res = await fetch(`${BASE_URL}/auth/update-password`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

/* =====================================
 * PRODUK
 * ===================================== */

// GET /get-produk
export async function getProductsApi() {
  const res = await fetch(`${BASE_URL}/get-produk`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
  });
  return handleResponse(res);
}

// GET /get-produk/:id
export async function getProductDetailApi(id) {
  const res = await fetch(`${BASE_URL}/get-produk/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
  });
  return handleResponse(res);
}

/* =====================================
 * KERANJANG
 * ===================================== */

// POST /add-keranjang
export async function addToCartApi(payload) {
  // contoh: { produk_id, quantity, meja }
  const res = await fetch(`${BASE_URL}/add-keranjang`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// GET /get-keranjang
export async function getCartApi() {
  const res = await fetch(`${BASE_URL}/get-keranjang`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
  });
  return handleResponse(res);
}

// DELETE /delete-item/:id
export async function deleteCartItemApi(id) {
  const res = await fetch(`${BASE_URL}/delete-item/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
  });
  return handleResponse(res);
}

// PUT /update-quantity
export async function updateCartQtyApi(payload) {
  // contoh: { id, quantity }
  const res = await fetch(`${BASE_URL}/update-quantity`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

/* =====================================
 * ORDER
 * ===================================== */

// POST /create-order
export async function createOrderApi(payload) {
  // contoh: { meja, total, metode_pembayaran }
  const res = await fetch(`${BASE_URL}/create-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// GET /get-order
export async function getOrdersApi() {
  const res = await fetch(`${BASE_URL}/get-order`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
  });
  return handleResponse(res);
}

/* =====================================
 * KUPON
 * ===================================== */

// POST /apply-kupon
export async function applyCouponApi(payload) {
  // contoh: { kode_kupon }
  const res = await fetch(`${BASE_URL}/apply-kupon`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// GET /get-kupon
export async function getCouponsApi() {
  const res = await fetch(`${BASE_URL}/auth/get-kupon`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
  });
  return handleResponse(res);
}
