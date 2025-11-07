import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getProducts } from "../../utils/productsApi";

import Header from "../Header/header.jsx";
import Categories from "../catalog/catalog_components/categories/categories.jsx";
import Sorter from "../catalog/catalog_components/sorter_wrapper/sorter_by.jsx";
import ProductCard from "../catalog/catalog_components/catalog_product_card/catalog_product_card.jsx";
import Footer from "../Footer/footer.jsx";

import "./catalog.css";

function CatalogPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  return (
    <div className="body">
      <Header />

      <main className="main_style">
        <Categories />
        <Sorter />

        {isLoading && <p>Загрузка...</p>}

        <div className="catalogWrapper">
          {data?.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`}>
              <ProductCard
                name={p.title}
                price={p.price + " $"}
                image={p.image}
              />
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default CatalogPage;
