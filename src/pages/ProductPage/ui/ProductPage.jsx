import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import styles from "./ProductPage.module.css";

import { getProductById } from "../../../entities/product/api/productsApi";
import ProductDetails from "../../../entities/product/ui/ProductDetails/ProductDetails";
import ProductTabs from "../../../entities/product/ui/ProductTabs/ProductTabs";

const ProductPage = () => {
  const { id } = useParams();

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
    enabled: Boolean(id),
  });

  if (isLoading) return <p className={styles.state}>Загрузка товара...</p>;
  if (isError || !product) return <p className={styles.state}>Ошибка загрузки товара</p>;

  return (
    <div className={styles.body}>
      <main className={styles.main}>
        <ProductDetails product={product} />
        <ProductTabs product={product} />
      </main>
    </div>
  );
};

export default ProductPage;
