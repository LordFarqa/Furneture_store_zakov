import React from "react";
import styles from "./OrderSumary.module.css";

const OrderSummary = ({ totalItems, totalPrice, discount }) => {
  const finalPrice = totalPrice - discount;

  return (
    <div className={styles.orderSummary}>
      <h3>Итого</h3>

      <div className={styles.summaryItem}>
        <span>Товаров</span>
        <span className={styles.summaryValue}>{totalItems}</span>
      </div>

      <div className={styles.summaryItem}>
        <span>Сумма</span>
        <span className={styles.summaryValue}>{totalPrice}</span>
      </div>

      <div className={styles.summaryItem}>
        <span>Скидка</span>
        <span className={styles.summaryValue}>{discount}</span>
      </div>

      <div className={styles.summaryTotal}>
        <span>К оплате</span>
        <span className={styles.summaryValue}>{finalPrice}</span>
      </div>

      <button className={styles.checkoutBtn} type="button">
        Оформить
      </button>
    </div>
  );
};

export default OrderSummary;
