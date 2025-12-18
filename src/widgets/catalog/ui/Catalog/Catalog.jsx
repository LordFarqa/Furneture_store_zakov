import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getProducts } from "../../../../entities/product/api/productsApi.js";

import Categories from "./CatalogComponents/categories/Categories.jsx";
import Sorter from "./CatalogComponents/sorter_wrapper/SorterBy.jsx";
import ProductCard from "../../../../shared/ui/productCard/ProductCard.jsx";

import styles from "./Catalog.module.css";

function CatalogPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  return (
    <div className={styles.body}>
      <main className={styles.main_style}>
        <Categories />
        <Sorter />

        {isLoading && <p>Загрузка...</p>}

        <div className={styles.catalogWrapper}>
          {data?.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              className={styles.cardLink}
            >
              <ProductCard
                id={p.id}
                title={p.title}
                price={p.price}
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
