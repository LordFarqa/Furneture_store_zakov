import React from "react";
import ProductCardLike from "./FavoriteAssets/favorite_product_card.jsx";
import SortSelect from "../../components/PurchasedGood/PurchasedGoodsSort/PurchasedGoodsSort.jsx";
import styles from "./FavoriteGoods.module.css";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../Utils/ProductsApi.js";

const FavoriteProducts = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["favoriteProducts"],
    queryFn: getProducts,
  });

  return (
    <div className={styles.body}>
      <main className={styles.main}>
        <div className={styles.c4Wrapper}>
          <div className={styles.byeTovarsLogoOr}>Избранные товары</div>

          <SortSelect />

          {isLoading && <p>Загрузка избранного...</p>}
          {isError && <p>Ошибка загрузки</p>}

          <div className={styles.byeTovarsWrapper}>
            {data?.map((p) => (
              <ProductCardLike
                key={p.id}
                image={p.image}
                title={p.title}
                price={p.price}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default FavoriteProducts;
