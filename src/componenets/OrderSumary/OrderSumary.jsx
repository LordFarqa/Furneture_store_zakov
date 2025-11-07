import React from 'react';
import styles from './OrderSumary.module.css';

const OrderSummary = ({ totalItems, totalPrice, discount }) => {
  const finalPrice = totalPrice - discount;
  
  return (
    <div className={styles.orderSummary}>
      <h3>Ваш заказ</h3>
      <div className={styles.summaryItem}>
        <span>Товары ({totalItems}):</span>
        <span className={styles.summaryValue}>{totalItems}</span>
      </div>
      <div className={styles.summaryItem}>
        <span>Общая стоимость:</span>
        <span className={styles.summaryValue}>{totalPrice} руб</span>
      </div>
      <div className={styles.summaryItem}>
        <span>Скидка:</span>
        <span className={styles.summaryValue}>{discount} руб</span>
      </div>
      <div className={styles.summaryTotal}>
        <span>Итого:</span>
        <span className={styles.summaryValue}>{finalPrice} руб</span>
      </div>
      <button className={styles.checkoutBtn}>Оформить заказ</button>
    </div>
  );
};

export default OrderSummary;