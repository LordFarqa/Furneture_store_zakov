import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import CartPage from './pages/CartPage/CartPage.jsx';
import CatalogMain from './componenets/catalog/catalog.jsx';
import PurchasedProducts from './pages/purchased_goods/PurchasedGoods.jsx';
import Home from './pages/Home/home';
import TovarInformationCard from './pages/Tovar_Information/tovar_information.jsx';
import FavoriteProducts from './pages/favorites/FavoritesGoods.jsx';
import ApiDemo from './componenets/ApiDemo/ApiDemo.jsx';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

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
          <Routes>
            <Route path="/product/:id" element={<TovarInformationCard />} />

            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<CatalogMain />} />
            <Route path="/purchased" element={<PurchasedProducts />} />
            <Route path="/favorites" element={<FavoriteProducts />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/api-demo" element={<ApiDemo />} />
          </Routes>
        </div>
      </Router>

      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}

export default App;
