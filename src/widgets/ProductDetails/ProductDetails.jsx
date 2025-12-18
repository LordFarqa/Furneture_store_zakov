import React, { useState } from "react";
import styles from "./ProductDetails.module.css";
import likeIconActive from "../../assets/images/like.svg";
import likeIconInactive from "../../assets/images/inactive_like.svg";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/slices/hooks";
import { toggleFavorite } from "../../store/slices/favoritesSlice";
import { addToCart } from "../../store/slices/cartSlice";

const ProductDetails = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [count, setCount] = useState(1);
  
  const favoriteIds = useAppSelector((state) => state.favorites.ids) || [];
  const isFavorite = Array.isArray(favoriteIds) ? favoriteIds.includes(product.id) : false;

  const handleFavoriteClick = () => {
    dispatch(toggleFavorite(product.id));
  };

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    }));
    for (let i = 1; i < count; i++) {
      dispatch(addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }));
    }
  };


  const handleBackClick = () => {
    navigate("/catalog");
  };

  return (
    <div className={styles.container}>
      <button onClick={handleBackClick} className={styles.backButton}>
        ← Назад
      </button>

      <div className={styles.card}>
        <div className={styles.imageBlock}>
          <img src={product.image} alt={product.title} className={styles.image} />
        </div>

        <div className={styles.infoBlock}>
          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.priceRow}>
            <span className={styles.price}>{product.price} руб</span>
            <img 
              src={isFavorite ? likeIconActive : likeIconInactive} 
              className={styles.likeIcon} 
              alt="favorite" 
              onClick={handleFavoriteClick}
              style={{ cursor: "pointer" }}
            />
          </div>

          <div className={styles.buyRow}>
            <div className={styles.counter}>
              <button onClick={() => setCount(c => Math.max(1, c-1))}>−</button>
              <span>{count}</span>
              <button onClick={() => setCount(c => c+1)}>+</button>
            </div>
            <button className={styles.buyButton} onClick={handleAddToCart}>
              В корзину
            </button>
          </div>

          <div className={styles.description}>
            {product.description || "Описание отсутствует"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;