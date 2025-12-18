import "./App.css";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CartPage from "./Pages/CartPage/CartPage.jsx";
import CatalogMain from "./components/Catalog/Catalog.jsx";
import PurchasedProducts from "./Pages/PurchasedGoods/PurchasedGoods.jsx";
import Home from "./Pages/Home/Home.jsx";
import TovarInformationCard from "./Pages/TovarInformation/TovarInformation.jsx";
import FavoriteProducts from "./Pages/Favorites/FavoritesGoods.jsx";
import ApiDemo from "./components/ApiDemo/ApiDemo.jsx";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5000,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="app-root">
          <Header />
          <Routes>
            <Route path="/product/:id" element={<TovarInformationCard />} />
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<CatalogMain />} />
            <Route path="/purchased" element={<PurchasedProducts />} />
            <Route path="/favorites" element={<FavoriteProducts />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/api-demo" element={<ApiDemo />} />
          </Routes>
          <Footer />
        </div>
      </Router>
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}

export default App;
