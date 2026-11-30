import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { CookiesProvider } from "react-cookie";

import "./index.css";

import HomePage from "./landing_page/home/HomePage";
import Signup from "./landing_page/signup/Signup";
import Login from "./landing_page/signup/Login";
import Home from "./landing_page/signup/Home";

import AboutPage from "./landing_page/about/AboutPage";
import ProductPage from "./landing_page/products/ProductPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";

import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";
import NotFound from "./landing_page/NotFound";
import FinoraChatbot from "./landing_page/FinoraChatbot";

import "react-toastify/dist/ReactToastify.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <CookiesProvider>
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home page is the first page shown when anyone visits */}
        <Route path="/" element={<HomePage />} />

        {/* Signup page opens "Open a free demat and trading account online" */}
        <Route path="/signup" element={<Signup />} />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Informational pages accessible to all visitors */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />

        {/* Dashboard shortcut */}
        <Route path="/dashboard" element={<Home />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <FinoraChatbot />
    </BrowserRouter>
  </CookiesProvider>,
);
