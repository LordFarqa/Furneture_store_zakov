import React from "react";

import ProductCard from "../../components/PurchasedGood/DateProductCard/PurchasedDateTovarCard.jsx";
import SortSelect from "../../components/PurchasedGood/PurchasedGoodsSort/PurchasedGoodsSort.jsx";
import styles from "./PurchasedGoods.module.css";
import testimage from "../../assets/images/Тестовая_мебель_1.jpg.png";

const PurchasedProducts = () => {
  const products = Array(8).fill({
    image: testimage,
    title: '"Белла" - Тумба с центральным пеналом',
    price: "30000",
    orderDate: "5 апреля",
  });

  return (
    <div className={styles.body}>
      <main className={styles.main}>
        <div className={styles.c4Wrapper}>
          <div className={styles.byeTovarsLogoOr}>Купленные товары</div>
          <SortSelect />
          <div className={styles.byeTovarsWrapper}>
            {products.map((product, index) => (
              <ProductCard
                key={index}
                image={product.image}
                title={product.title}
                price={product.price}
                orderDate={product.orderDate}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PurchasedProducts;
