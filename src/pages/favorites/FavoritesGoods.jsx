import React from 'react';
import Header from '../../componenets/Header/header.jsx';
import Footer from '../../componenets/Footer/footer.jsx';
import ProductCardLike from './favorite_assets/favorite_product_card.jsx';
import SortSelect from '../../componenets/Purchased_good/PurchasedGoodsSort/purchased_goods_sort.jsx';
import styles from '../favorites/FavoriteGoods.module.css';

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../utils/productsApi";

const FavoriteProducts = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["favoriteProducts"],
    queryFn: getProducts,
  });

  return (
    <div className={styles.body}>
      <Header />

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

      <Footer />
    </div>
  );
};

export default FavoriteProducts;
