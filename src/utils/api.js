// // // // // // // // frontend/src/utils/api.js
// // // // // // // const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000/api";

// // // // // // // export async function apiFetch(path, options = {}, token) {
// // // // // // //   const headers = {
// // // // // // //     "Content-Type": "application/json",
// // // // // // //     ...(options.headers || {}),
// // // // // // //   };

// // // // // // //   if (token) headers["Authorization"] = `Bearer ${token}`;

// // // // // // //   // Ensure body not sent for GET/HEAD unless provided
// // // // // // //   const fetchOpts = {
// // // // // // //     ...options,
// // // // // // //     headers,
// // // // // // //   };

// // // // // // //   try {
// // // // // // //     const res = await fetch(`${API_BASE}${path}`, fetchOpts);

// // // // // // //     // Try parse JSON safely (may be empty)
// // // // // // //     let data = null;
// // // // // // //     try {
// // // // // // //       data = await res.json();
// // // // // // //     } catch (e) {
// // // // // // //       data = null;
// // // // // // //     }

// // // // // // //     if (!res.ok) {
// // // // // // //       // include status & server message if available
// // // // // // //       const msg = data?.error || data?.message || `Request failed (${res.status})`;
// // // // // // //       const err = new Error(msg);
// // // // // // //       err.status = res.status;
// // // // // // //       err.response = data;
// // // // // // //       throw err;
// // // // // // //     }

// // // // // // //     return data;
// // // // // // //   } catch (err) {
// // // // // // //     // Network-level error (server down, CORS, DNS, etc.)
// // // // // // //     if (err.name === "TypeError" && err.message === "Failed to fetch") {
// // // // // // //       throw new Error("Network error: Could not reach server. Is backend running on http://localhost:5000 ?");
// // // // // // //     }
// // // // // // //     throw err;
// // // // // // //   }
// // // // // // // }

// // // // // // // export default apiFetch;

// // // // // // const API_BASE = "http://localhost:5000/api";

// // // // // // export async function apiFetch(path, options = {}, token) {
// // // // // //   const headers = {
// // // // // //     "Content-Type": "application/json",
// // // // // //     ...(options.headers || {}),
// // // // // //   };

// // // // // //   if (token) {
// // // // // //     headers.Authorization = `Bearer ${token}`;
// // // // // //   }

// // // // // //   try {
// // // // // //     console.log("API CALL 👉", API_BASE + path); // 🔥 DEBUG

// // // // // //     const res = await fetch(API_BASE + path, {
// // // // // //       ...options,
// // // // // //       headers,
// // // // // //     });

// // // // // //     const data = await res.json().catch(() => ({}));

// // // // // //     if (!res.ok) {
// // // // // //       throw new Error(data.message || "API Error");
// // // // // //     }

// // // // // //     return data;
// // // // // //   } catch (err) {
// // // // // //     console.error("API FETCH ERROR:", err.message);
// // // // // //     throw err;
// // // // // //   }
// // // // // // }
// // // // // // // 

// // // // // // frontend/src/utils/api.js
// // // // // const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000/api";

// // // // // export async function apiFetch(path, options = {}, token) {
// // // // //   const headers = {
// // // // //     ...(options.headers || {}),
// // // // //   };

// // // // //   // 🔐 Authorization
// // // // //   if (token) {
// // // // //     headers.Authorization = `Bearer ${token}`;
// // // // //   }

// // // // //   // ❗ IMPORTANT:
// // // // //   // Only set JSON header when body is NOT FormData
// // // // //   if (options.body && !(options.body instanceof FormData)) {
// // // // //     headers["Content-Type"] = "application/json";
// // // // //   }

// // // // //   try {
// // // // //     console.log("API CALL 👉", API_BASE + path);

// // // // //     const res = await fetch(API_BASE + path, {
// // // // //       ...options,
// // // // //       headers,
// // // // //     });

// // // // //     // Safely parse JSON (some responses may be empty)
// // // // //     let data = null;
// // // // //     try {
// // // // //       data = await res.json();
// // // // //     } catch (e) {
// // // // //       data = null;
// // // // //     }

// // // // //     if (!res.ok) {
// // // // //       const msg =
// // // // //         data?.message ||
// // // // //         data?.error ||
// // // // //         `Request failed (${res.status})`;
// // // // //       const err = new Error(msg);
// // // // //       err.status = res.status;
// // // // //       err.response = data;
// // // // //       throw err;
// // // // //     }

// // // // //     return data;
// // // // //   } catch (err) {
// // // // //     console.error("API FETCH ERROR:", err.message);
// // // // //     throw err;
// // // // //   }
// // // // // }

// // // // // export default apiFetch;
// // // // // frontend/src/utils/api.js

// // // // const API_BASE =
// // // //   process.env.REACT_APP_API_BASE || "http://localhost:5000/api";

// // // // export async function apiFetch(path, options = {}, token) {
// // // //   const headers = { ...(options.headers || {}) };

// // // //   // 🔐 Attach token if provided
// // // //   if (token) {
// // // //     headers.Authorization = `Bearer ${token}`;
// // // //   }

// // // //   // ❗ IMPORTANT:
// // // //   // Do NOT set Content-Type for FormData
// // // //   // Browser will set multipart/form-data with boundary
// // // //   if (options.body && !(options.body instanceof FormData)) {
// // // //     headers["Content-Type"] = "application/json";
// // // //   }

// // // //   try {
// // // //     console.log("➡️ API CALL:", API_BASE + path);

// // // //     const response = await fetch(API_BASE + path, {
// // // //       ...options,
// // // //       headers,
// // // //     });

// // // //     // Safely parse JSON (some responses may be empty)
// // // //     let data = null;
// // // //     try {
// // // //       data = await response.json();
// // // //     } catch (e) {
// // // //       data = null;
// // // //     }

// // // //     if (!response.ok) {
// // // //       const message =
// // // //         data?.message ||
// // // //         data?.error ||
// // // //         `Request failed (${response.status})`;
// // // //       const err = new Error(message);
// // // //       err.status = response.status;
// // // //       err.response = data;
// // // //       throw err;
// // // //     }

// // // //     return data;
// // // //   } catch (err) {
// // // //     console.error("❌ API FETCH ERROR:", err.message);
// // // //     throw err;
// // // //   }
// // // // }

// // // // export default apiFetch;
// // // // frontend/src/utils/api.js

// // // const API_BASE =
// // //   process.env.REACT_APP_API_BASE || "http://localhost:5000/api";

// // // /**
// // //  * Universal API fetch helper
// // //  * Usage:
// // //  *  apiFetch("/products")
// // //  *  apiFetch("/orders", { method: "POST", body: JSON.stringify(data) }, token)
// // //  *  apiFetch("/admin/products/123", { method: "PUT", body: formData }, token)
// // //  */
// // // export async function apiFetch(path, options = {}, token) {
// // //   const headers = { ...(options.headers || {}) };

// // //   // 🔐 Attach token if provided
// // //   if (token) {
// // //     headers.Authorization = `Bearer ${token}`;
// // //   }

// // //   /**
// // //    * ❗ IMPORTANT
// // //    * If body is FormData → DO NOT set Content-Type
// // //    * Browser will auto set multipart/form-data with boundary
// // //    */
// // //   if (options.body && !(options.body instanceof FormData)) {
// // //     headers["Content-Type"] = "application/json";
// // //   }

// // //   try {
// // //     const url = API_BASE + path;
// // //     console.log("➡️ API CALL:", url);

// // //     const res = await fetch(url, {
// // //       ...options,
// // //       headers,
// // //     });

// // //     // Safely parse JSON (some APIs return empty body)
// // //     let data = null;
// // //     try {
// // //       data = await res.json();
// // //     } catch {
// // //       data = null;
// // //     }

// // //     if (!res.ok) {
// // //       const message =
// // //         data?.message ||
// // //         data?.error ||
// // //         `Request failed (${res.status})`;
// // //       const err = new Error(message);
// // //       err.status = res.status;
// // //       err.response = data;
// // //       throw err;
// // //     }

// // //     return data;
// // //   } catch (err) {
// // //     console.error("❌ API FETCH ERROR:", err.message);
// // //     throw err;
// // //   }
// // // }

// // // export default apiFetch;
// // const API_BASE =
// //   process.env.REACT_APP_API_BASE || "http://localhost:5000/api";

// // /**
// //  * Universal API fetch helper
// //  * Token will be auto-picked from localStorage if not passed
// //  */
// // export async function apiFetch(path, options = {}, token) {
// //   const headers = { ...(options.headers || {}) };

// //   // 🔐 AUTO TOKEN FIX (IMPORTANT)
// //   const authToken = token || localStorage.getItem("token");
// //   if (authToken) {
// //     headers.Authorization = `Bearer ${authToken}`;
// //   }

// //   /**
// //    * ❗ IMPORTANT
// //    * If body is FormData → DO NOT set Content-Type
// //    */
// //   if (options.body && !(options.body instanceof FormData)) {
// //     headers["Content-Type"] = "application/json";
// //   }

// //   try {
// //     const url = API_BASE + path;
// //     console.log("➡️ API CALL:", url);

// //     const res = await fetch(url, {
// //       ...options,
// //       headers,
// //     });

// //     let data = null;
// //     try {
// //       data = await res.json();
// //     } catch {
// //       data = null;
// //     }

// //     if (!res.ok) {
// //       const message =
// //         data?.message ||
// //         data?.error ||
// //         `Request failed (${res.status})`;
// //       const err = new Error(message);
// //       err.status = res.status;
// //       err.response = data;
// //       throw err;
// //     }

// //     return data;
// //   } catch (err) {
// //     console.error("❌ API FETCH ERROR:", err.message);
// //     throw err;
// //   }
// // }

// // export default apiFetch;
// const API_BASE =
//   process.env.REACT_APP_API_BASE || "http://localhost:5000/api";
   

// export async function apiFetch(path, options = {}, token) {
//   const headers = { ...(options.headers || {}) };

//   // 🔐 AUTO TOKEN (CRITICAL FIX)
//   const authToken = token || localStorage.getItem("token");
//   if (authToken) {
//     headers.Authorization = `Bearer ${authToken}`;
//   }

//   if (options.body && !(options.body instanceof FormData)) {
//     headers["Content-Type"] = "application/json";
//   }

//   const res = await fetch(API_BASE + path, {
//     ...options,
//     headers,
//   });

//   let data = null;
//   try {
//     data = await res.json();
//   } catch {}

//   if (!res.ok) {
//     throw new Error(data?.message || "API Error");
//   }

//   return data;
// }

// export default apiFetch;
// frontend/src/utils/api.js

const API_BASE =
  process.env.REACT_APP_API_BASE || "http://localhost:5000/api";

/**
 * Universal API fetch helper
 * Token auto-picks from localStorage
 */
export async function apiFetch(path, options = {}, token) {
  const headers = { ...(options.headers || {}) };

  // 🔐 Auto token
  const authToken = token || localStorage.getItem("token");
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  // JSON header only if body is NOT FormData
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(API_BASE + path, {
    ...options,
    headers,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {}

  if (!response.ok) {
    throw new Error(data?.message || "API Error");
  }

  return data;
}

export default apiFetch;
