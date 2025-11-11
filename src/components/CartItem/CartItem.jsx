import React from "react";
import styles from "./CartItem.module.css";
import likeIcon from "../../assets/images/Лайк_aktiv.svg";
import deleteIcon from "../../assets/images/Удалить тему.svg";
import item_img from "../../assets/images/Тестовая_мебель_1.jpg.png";

const CartItem = ({ item }) => {
  return (
    <div className={styles.cartItem}>
      <img src={item_img} className={styles.itemImage} alt={item.name} />
      <div className={styles.itemContent}>
        <div>
          <div className={styles.itemName}>{item.name}</div>
          <div className={styles.itemActions}>
            <img src={likeIcon} className={styles.likeIcon} alt="Like" />
            <img src={deleteIcon} className={styles.deleteIcon} alt="Delete" />
          </div>
          <div className={styles.itemDate}>Дата добавления: {item.date}</div>
        </div>
        <div>
          <div className={styles.itemPrice}>{item.price} руб</div>
          <div className={styles.itemCounter}>
            <button className={styles.counterBtn}>-</button>
            <input
              type="number"
              value="1"
              min="1"
              className={styles.counterInput}
            />
            <button className={styles.counterBtn}>+</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
