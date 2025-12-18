import React from "react";
import { Routes, Route } from "react-router-dom";

import HomePageMain from "../../pages/HomePage/ui/HomePageMain";
import CatalogPage from "../../pages/CatalogPage/ui/CatalogPage";
import CartPage from "../../pages/CartPage/ui/CartPage";
import FavoritesPage from "../../pages/FavoritesPage/ui/FavoritesPage";
import PurchasedPage from "../../pages/PurchasedPage/ui/PurchasedPage";
import ProductPage from "../../pages/ProductPage/ui/ProductPage";
import ApiDemoPage from "../../pages/apiDemo/ui/ApiDemoPage";
import AboutPage from "../../pages/AboutPage/ui/AboutPage";

export const AppRouter = () => (
  <Routes>
    <Route path="/" element={<HomePageMain />} />
    <Route path="/catalog" element={<CatalogPage />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/favorites" element={<FavoritesPage />} />
    <Route path="/purchased" element={<PurchasedPage />} />
    <Route path="/product/:id" element={<ProductPage />} />
    <Route path="/api-demo" element={<ApiDemoPage />} />
    <Route path="/about" element={<AboutPage />} />
  </Routes>
);
