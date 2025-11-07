import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../../utils/productsApi";

import Header from "../../componenets/Header/header.jsx";
import ProductDetails from "../../componenets/ProductDetails/product_details.jsx";
import ProductTabs from "../../componenets/ProductTabs/product_tabs.jsx";
import Footer from "../../componenets/Footer/footer.jsx";

const TovarInformationCard = () => {
  const { id } = useParams();

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
  });

  if (isLoading) return <p>Загрузка товара...</p>;
  if (isError) return <p>Ошибка загрузки товара</p>;

  return (
    <div className="body">
      <Header />
      <main className="main">


        <ProductDetails product={product} />
        <ProductTabs product={product} />

      </main>
      <Footer />
    </div>
  );
};

export default TovarInformationCard;
