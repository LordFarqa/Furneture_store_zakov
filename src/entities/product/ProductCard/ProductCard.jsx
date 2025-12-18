import React from "react";
import styles from "./ProductCard.module.css";

import { useNavigate } from "react-router-dom";
// ИСПРАВЛЕНО: изменён путь импорта хуков
import { useAppDispatch, useAppSelector } from "../../../store/slices/hooks";

import { toggleFavorite } from "../../../favorites/model/favoritesSlice";
import { addToCart } from "../../../cart/model/cartSlice";

import likeActive from "../../../../assets/images/like.svg";
import likeInactive from "../../../../assets/images/inactivelike.svg";

const ProductCard = ({ id, image, title, price, showActions = true, disableNavigate = false }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const favoriteIds = useAppSelector((state) => state.favorites.ids) || [];
  const cartItems = useAppSelector((state) => state.cart.items) || [];

  const isFavorite = Array.isArray(favoriteIds) ? favoriteIds.includes(id) : false;
  const cartItem = cartItems.find((item) => item.id === id);
  const inCartQuantity = cartItem ? cartItem.quantity : 0;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite(id));
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ id, title, price, image }));
  };

const handleCardClick = () => {
  if (disableNavigate) return;
  navigate(`/product/${id}`);
};

  return (
    <div
      className={styles.tovarCard}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") handleCardClick();
      }}
      style={{ cursor: disableNavigate ? "default" : "pointer" }}
    >
      <div className={styles.productImageWrapper}>
        <img src={image} alt={title} className={styles.tovarImg} />
        {inCartQuantity > 0 && <div className={styles.cartBadge}>{inCartQuantity}</div>}
      </div>

      <div className={styles.tovarTextLogo}>{title}</div>

      <div className={styles.priceAndLoverWrapper}>
        <div className={styles.tovarPrice}>{price}</div>

        {showActions && (
          <div className={styles.favoriteWrapper} onClick={handleFavoriteClick} role="button" tabIndex={0}>
            <img className={styles.serdechko} src={isFavorite ? likeActive : likeInactive} alt="favorite" />
          </div>
        )}
      </div>

      {showActions && (
        <button
          className={`${styles.byeButton} ${inCartQuantity > 0 ? styles.inCart : ""}`}
          onClick={handleAddToCart}
          type="button"
        >
          {inCartQuantity > 0 ? "Добавить ещё" : "В корзину"}
        </button>
      )}
    </div>
  );
};

export default ProductCard;