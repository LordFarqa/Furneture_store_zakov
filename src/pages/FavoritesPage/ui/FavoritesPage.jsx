// src/pages/favorites/ui/FavoritesPage.jsx
import React, { useEffect } from "react";
import styles from "./FavoritesPage.module.css";
import SortSelect from "../../../shared/ui/sortSelect/SortSelect.jsx";
import ProductCard from "../../../shared/ui/productCard/ProductCard.jsx";
import { Link } from "react-router-dom";
// ИСПРАВЛЕНО: изменён путь импорта хуков
import { useAppDispatch, useAppSelector } from "../../../store/slices/hooks.js";
import { fetchProducts } from "../../../store/slices/productsSlice.js";

const FavoritesPage = () => {
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector((s) => s.favorites.ids || []);
  const products = useAppSelector((s) => s.products.items || []);
  const loading = useAppSelector((s) => s.products.loading);

  useEffect(() => {
    if (!products || products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const favProducts = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className={styles.body}>
      <main className={styles.main}>
        <div className={styles.c4Wrapper}>
          <div className={styles.byeTovarsLogoOr}>Избранные товары</div>

          <SortSelect />

          {loading && <p>Загрузка...</p>}

          <div className={styles.byeTovarsWrapper}>
            {favProducts.length === 0 && <p>Нет избранных товаров</p>}
            {favProducts.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className={styles.productLink}>
                <ProductCard id={p.id} image={p.image} title={p.title} price={p.price} />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default FavoritesPage;