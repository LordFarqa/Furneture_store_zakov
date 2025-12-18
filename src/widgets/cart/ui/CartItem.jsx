import React from "react";
import styles from "./CartItem.module.css";

// ИСПРАВЛЕНО: изменён путь импорта хуков
import { useAppDispatch } from "../../../store/slices/hooks";
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  updateQuantity,
} from "../../../entities/cart/model/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useAppDispatch();

  const handleIncrement = () => dispatch(incrementQuantity(item.id));
  const handleDecrement = () => dispatch(decrementQuantity(item.id));
  const handleRemove = () => dispatch(removeFromCart(item.id));

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!Number.isNaN(value) && value >= 0) {
      dispatch(updateQuantity({ id: item.id, quantity: value }));
    }
  };

  return (
    <div className={styles.cartItem}>
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.title} className={styles.productImage} />
      </div>

      <div className={styles.infoWrapper}>
        <div className={styles.title}>{item.title}</div>
        <div className={styles.price}>{item.price}</div>
      </div>

      <div className={styles.quantityWrapper}>
        <button onClick={handleDecrement} className={styles.quantityButton} disabled={item.quantity <= 1}>
          -
        </button>

        <input
          type="number"
          min={1}
          value={item.quantity}
          onChange={handleQuantityChange}
          className={styles.quantityInput}
        />

        <button onClick={handleIncrement} className={styles.quantityButton}>
          +
        </button>
      </div>

      <div className={styles.totalWrapper}>
        <div className={styles.totalPrice}>{Number(item.price) * item.quantity}</div>
        <button onClick={handleRemove} className={styles.removeButton} type="button">
          Удалить
        </button>
      </div>
    </div>
  );
};

export default CartItem;