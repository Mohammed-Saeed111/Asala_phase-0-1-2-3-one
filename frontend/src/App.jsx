import { Routes, Route, Navigate } from "react-router-dom";

import DesignSystem from "./pages/DesignSystem.jsx";
import Home from "./pages/Home.jsx";
import RoleSelection from "./pages/RoleSelection.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Accessibility from "./pages/Accessibility.jsx";
import SellerPending from "./pages/SellerPending.jsx";
import ProviderPending from "./pages/ProviderPending.jsx";
import Rejected from "./pages/Rejected.jsx";

import Discover from "./pages/shop/Discover.jsx";
import SearchResults from "./pages/shop/SearchResults.jsx";
import Categories from "./pages/shop/Categories.jsx";
import ProductDetail from "./pages/shop/ProductDetail.jsx";
import Cart from "./pages/shop/Cart.jsx";
import Wishlist from "./pages/shop/Wishlist.jsx";
import CheckoutShipping from "./pages/shop/CheckoutShipping.jsx";
import CheckoutPayment from "./pages/shop/CheckoutPayment.jsx";
import OrderSuccess from "./pages/shop/OrderSuccess.jsx";
import OrderTracking from "./pages/shop/OrderTracking.jsx";
import OrderHistory from "./pages/shop/OrderHistory.jsx";
import GiftSets from "./pages/shop/GiftSets.jsx";
import Review from "./pages/shop/Review.jsx";

import RequireSeller from "./components/RequireSeller.jsx";
import Dashboard from "./pages/seller/Dashboard.jsx";
import Products from "./pages/seller/Products.jsx";
import ProductForm from "./pages/seller/ProductForm.jsx";
import Inventory from "./pages/seller/Inventory.jsx";
import Orders from "./pages/seller/Orders.jsx";
import Analytics from "./pages/seller/Analytics.jsx";
import Messages from "./pages/seller/Messages.jsx";
import Reviews from "./pages/seller/Reviews.jsx";
import StoreSettings from "./pages/seller/StoreSettings.jsx";
import Payouts from "./pages/seller/Payouts.jsx";
import Certificates from "./pages/seller/Certificates.jsx";

import RequireProvider from "./components/RequireProvider.jsx";
import ProviderDashboard from "./pages/provider/ProviderDashboard.jsx";
import ProviderBookings from "./pages/provider/ProviderBookings.jsx";
import ProviderVerification from "./pages/provider/ProviderVerification.jsx";
import ProviderSettings from "./pages/provider/ProviderSettings.jsx";

const S = (el) => <RequireSeller>{el}</RequireSeller>;
const P = (el) => <RequireProvider>{el}</RequireProvider>;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/role" element={<RoleSelection />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/accessibility" element={<Accessibility />} />
      <Route path="/seller-pending" element={<SellerPending />} />
      <Route path="/provider-pending" element={<ProviderPending />} />
      <Route path="/rejected" element={<Rejected />} />
      <Route path="/design-system" element={<DesignSystem />} />

      <Route path="/shop" element={<Discover />} />
      <Route path="/shop/search" element={<SearchResults />} />
      <Route path="/shop/categories" element={<Categories />} />
      <Route path="/shop/gift-sets" element={<GiftSets />} />
      <Route path="/shop/product/:id" element={<ProductDetail />} />
      <Route path="/shop/cart" element={<Cart />} />
      <Route path="/shop/wishlist" element={<Wishlist />} />
      <Route path="/shop/checkout/shipping" element={<CheckoutShipping />} />
      <Route path="/shop/checkout/payment" element={<CheckoutPayment />} />
      <Route path="/shop/order-success/:id" element={<OrderSuccess />} />
      <Route path="/shop/track/:id" element={<OrderTracking />} />
      <Route path="/shop/orders" element={<OrderHistory />} />
      <Route path="/shop/review/:orderId" element={<Review />} />

      <Route path="/seller" element={S(<Dashboard />)} />
      <Route path="/seller/products" element={S(<Products />)} />
      <Route path="/seller/products/new" element={S(<ProductForm />)} />
      <Route path="/seller/products/:id/edit" element={S(<ProductForm />)} />
      <Route path="/seller/inventory" element={S(<Inventory />)} />
      <Route path="/seller/orders" element={S(<Orders />)} />
      <Route path="/seller/analytics" element={S(<Analytics />)} />
      <Route path="/seller/messages" element={S(<Messages />)} />
      <Route path="/seller/reviews" element={S(<Reviews />)} />
      <Route path="/seller/settings" element={S(<StoreSettings />)} />
      <Route path="/seller/payouts" element={S(<Payouts />)} />
      <Route path="/seller/certificates" element={S(<Certificates />)} />

      <Route path="/provider" element={P(<ProviderDashboard />)} />
      <Route path="/provider/bookings" element={P(<ProviderBookings />)} />
      <Route path="/provider/verification" element={P(<ProviderVerification />)} />
      <Route path="/provider/settings" element={P(<ProviderSettings />)} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
