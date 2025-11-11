import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getProducts } from "../../Utils/ProductsApi.js";

import Categories from "../../components/Catalog/CatalogComponents/categories/categories.jsx";
import Sorter from "../../components/Catalog/CatalogComponents/sorter_wrapper/sorter_by.jsx";
import ProductCard from "../../components/Catalog/CatalogComponents/catalog_product_card/catalog_product_card.jsx";

import "/src/Pages/Catalog/Catalog.module.css";

function CatalogPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  return (
    <div className="body">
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
    </div>
  );
}

export default CatalogPage;
