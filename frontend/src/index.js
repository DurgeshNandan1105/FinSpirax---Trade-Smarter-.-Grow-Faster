import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { CookiesProvider } from "react-cookie";

import "./index.css";
import "./dashboard/dashboard.css";
import "react-toastify/dist/ReactToastify.css";

// Landing Page Components
import HomePage from "./landing_page/home/HomePage";
import Signup from "./landing_page/signup/Signup";
import Login from "./landing_page/signup/Login";
import AboutPage from "./landing_page/about/AboutPage";
import ProductPage from "./landing_page/products/ProductPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";
import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";
import NotFound from "./landing_page/NotFound";
import FinoraChatbot from "./landing_page/FinoraChatbot";

// Unified Trading Dashboard
import DashboardHome from "./dashboard/components/Home";

// Unified FinSpirax Academy
import AcademyApp from "./academy/App";

function AppLayout() {
  const location = useLocation();

  const isDashboard =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/orders") ||
    location.pathname.startsWith("/holdings") ||
    location.pathname.startsWith("/positions") ||
    location.pathname.startsWith("/funds") ||
    location.pathname.startsWith("/apps");

  const isAcademy = location.pathname.startsWith("/academy");

  return (
    <>
      {/* Show main website Navbar only when NOT on Dashboard and NOT on Academy */}
      {!isDashboard && !isAcademy && <Navbar />}

      <Routes>
        {/* Landing Page Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />

        {/* Unified Trading Dashboard Routes */}
        <Route path="/dashboard/*" element={<DashboardHome />} />
        <Route path="/orders" element={<Navigate to="/dashboard/orders" replace />} />
        <Route path="/holdings" element={<Navigate to="/dashboard/holdings" replace />} />
        <Route path="/positions" element={<Navigate to="/dashboard/positions" replace />} />
        <Route path="/funds" element={<Navigate to="/dashboard/funds" replace />} />
        <Route path="/apps" element={<Navigate to="/dashboard/apps" replace />} />

        {/* Unified FinSpirax Academy Routes */}
        <Route path="/academy/*" element={<AcademyApp />} />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Show main website Footer only when NOT on Dashboard and NOT on Academy */}
      {!isDashboard && !isAcademy && <Footer />}

      {/* Finora AI Assistant (On Dashboard, DashboardHome renders its integrated Finora) */}
      {!isDashboard && <FinoraChatbot />}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <CookiesProvider>
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  </CookiesProvider>
);
