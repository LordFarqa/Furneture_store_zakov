import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../../Utils/ProductsApi.js";

import ProductDetails from "../../components/ProductDetails/ProductDetails.jsx";
import ProductTabs from "../../components/ProductTabs/ProductTabs.jsx";

const TovarInformationCard = () => {
  const { id } = useParams();

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
  });

  if (isLoading) return <p>Загрузка товара...</p>;
  if (isError) return <p>Ошибка загрузки товара</p>;

  return (
    <div className="body">
      <main className="main">
        <ProductDetails product={product} />
        <ProductTabs product={product} />
      </main>
    </div>
  );
};

export default TovarInformationCard;
