import React from "react";
import styles from "./ProductCard.module.css";

// ИСПРАВЛЕНО: изменён путь импорта хуков
import { useAppDispatch, useAppSelector } from "../../../store/slices/hooks";
import { toggleFavorite } from "../../../store/slices/favoritesSlice";
import { addToCart } from "../../../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";

const ProductCard = ({
  id,
  image,
  title,
  price,
  showActions = true,
  disableNavigate = false,
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const favoriteIds = useAppSelector((state) => state.favorites.ids) || [];
  const cartItems = useAppSelector((state) => state.cart.items) || [];
  const isFavorite = Array.isArray(favoriteIds) ? favoriteIds.includes(id) : false;

  const cartItem = cartItems.find(item => item.id === id);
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
      onKeyDown={(e) => { if (e.key === "Enter") handleCardClick(); }}
      style={{ cursor: disableNavigate ? "default" : "pointer" }}
    >
      <div className={styles.productImageWrapper}>
        <img src={image} alt={title} className={styles.tovarImg} />
        {inCartQuantity > 0 && (
          <div className={styles.cartBadge}>
            {inCartQuantity} в корзине
          </div>
        )}
      </div>

      <div className={styles.tovarTextLogo}>{title}</div>

      <div className={styles.priceAndLoverWrapper}>
        <div className={styles.tovarPrice}>{price} руб</div>
      </div>
    </div>
  );
};

export default ProductCard;