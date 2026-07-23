import axios from "axios";

const api = axios.create({ baseURL: "/api", headers: { "Content-Type": "application/json" } });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("asala_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// رابط الأصل للملفات المرفوعة (يزيل /api)
export const ASSET_BASE = "";
export const assetUrl = (u) => (u && u.startsWith("/uploads") ? u : u || "");

export const authService = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
  forgotPassword: (data) => api.post("/auth/forgot-password", data),
  verifyCode: (data) => api.post("/auth/verify-code", data),
  resetPassword: (data) => api.post("/auth/reset-password", data),
  updateAccessibility: (data) => api.put("/auth/accessibility", data),
  getVerificationStatus: () => api.get("/auth/verification-status"),
  uploadVerificationDoc: (formData) => api.post("/auth/verification-doc", formData, { headers: { "Content-Type": "multipart/form-data" } }),
};

export const productService = {
  list: (params) => api.get("/products", { params }),
  get: (id) => api.get(`/products/${id}`),
  categories: () => api.get("/products/meta/categories"),
  addReview: (id, data) => api.post(`/products/${id}/reviews`, data),
};

export const cartService = {
  get: () => api.get("/cart"),
  add: (productId, qty = 1) => api.post("/cart", { productId, qty }),
  update: (productId, qty) => api.put(`/cart/${productId}`, { qty }),
  remove: (productId) => api.delete(`/cart/${productId}`),
  clear: () => api.delete("/cart"),
};

export const orderService = {
  create: (data) => api.post("/orders", data),
  list: () => api.get("/orders"),
  get: (id) => api.get(`/orders/${id}`),
  advance: (id) => api.put(`/orders/${id}/advance`),
  reorder: (id) => api.post(`/orders/${id}/reorder`),
};

export const wishlistService = {
  get: () => api.get("/wishlist"),
  toggle: (productId) => api.post(`/wishlist/${productId}`),
  moveToCart: (productId) => api.post(`/wishlist/${productId}/move-to-cart`),
};

// دفع فعلي عبر البوابة
export const paymentService = {
  initiate: (orderId) => api.post("/payments/initiate", { orderId }),
  confirm: (transactionId) => api.post("/payments/confirm", { transactionId }),
};

export const sellerService = {
  dashboard: () => api.get("/seller/dashboard"),
  products: () => api.get("/seller/products"),
  createProduct: (data) => api.post("/seller/products", data),
  updateProduct: (id, data) => api.put(`/seller/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/seller/products/${id}`),
  uploadPhotos: (formData) => api.post("/seller/products/upload", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  bulkStock: (updates) => api.put("/seller/stock/bulk", { updates }),
  exportStock: () => api.get("/seller/stock/export", { responseType: "blob" }),
  importStock: (formData) => api.post("/seller/stock/import", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  orders: () => api.get("/seller/orders"),
  updateOrderStatus: (id, sellerStatus) => api.put(`/seller/orders/${id}/status`, { sellerStatus }),
  analytics: () => api.get("/seller/analytics"),
  conversations: () => api.get("/seller/conversations"),
  reply: (id, data) => api.post(`/seller/conversations/${id}/reply`, data),
  reviews: () => api.get("/seller/reviews"),
  replyReview: (data) => api.post("/seller/reviews/reply", data),
  store: () => api.get("/seller/store"),
  updateStore: (data) => api.put("/seller/store", data),
  uploadStoreMedia: (formData) => api.post("/seller/store/media", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  updatePayout: (data) => api.put("/seller/store/payout", data),
  generateCertificate: (id) => api.post(`/seller/products/${id}/certificate`),
};

// لوحة الصنايعي
export const providerService = {
  dashboard: () => api.get("/provider/dashboard"),
  bookings: () => api.get("/provider/bookings"),
  updateBooking: (id, data) => api.put(`/provider/bookings/${id}`, data),
  createBooking: (data) => api.post("/provider/bookings", data),
};

export default api;
