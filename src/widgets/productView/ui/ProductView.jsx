import React from "react";

import ProductDetails from "../../../components/ProductDetails/ProductDetails.jsx";
import ProductTabs from "../../../components/ProductTabs/ProductTabs.jsx";

const ProductView = ({ product }) => {
  return (
    <>
      <ProductDetails product={product} />
      <ProductTabs product={product} />
    </>
  );
};

export default ProductView;
