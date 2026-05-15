import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// User-facing components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Keranjang from './components/Keranjang';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import { CartProvider } from './context/CartContext';

// Admin components
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminProductFormPage from './pages/admin/AdminProductFormPage';
import AdminLayout from './components/admin/AdminLayout';
import AdminProtectedRoute from './components/admin/AdminProtectedRoute';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { AdminProductProvider } from './context/AdminProductContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Layout wrapper untuk halaman user (dengan Navbar, Footer, Cart)
function UserLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
      <Keranjang />
    </>
  );
}

// Layout wrapper untuk halaman admin (dengan AdminLayout sidebar)
function AdminWrapper({ children }) {
  return (
    <AdminProtectedRoute>
      <AdminLayout>
        {children}
      </AdminLayout>
    </AdminProtectedRoute>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <AdminProductProvider>
          <CartProvider>
            <Routes>
              {/* ===== Admin Routes ===== */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin/dashboard"
                element={<AdminWrapper><AdminDashboardPage /></AdminWrapper>}
              />
              <Route
                path="/admin/products"
                element={<AdminWrapper><AdminProductsPage /></AdminWrapper>}
              />
              <Route
                path="/admin/add-product"
                element={<AdminWrapper><AdminProductFormPage mode="add" /></AdminWrapper>}
              />
              <Route
                path="/admin/edit-product/:id"
                element={<AdminWrapper><AdminProductFormPage mode="edit" /></AdminWrapper>}
              />

              {/* ===== User Routes ===== */}
              <Route path="/*" element={<UserLayout />} />
            </Routes>
          </CartProvider>
        </AdminProductProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  );
}
