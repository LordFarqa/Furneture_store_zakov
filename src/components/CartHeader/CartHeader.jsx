import React from 'react';
import styles from './Cartheader.module.css';

const CartHeader = () => {
  return (
    <div className={styles.cartHeader}>
      <div className={styles.cartTitle}>Корзина</div>
    </div>
  );
};

export default CartHeader;