import React from 'react';
import styles from './purchased_date_tovar_card.module.css';


import likeIcon from '../../../assets/images/Лайк.svg';
import image from '../../../assets/images/Тестовая_мебель_1.jpg.png';

const ProductCardDate = ({ title, price, orderDate }) => {
  return (
    <div className={styles.tovarCard}>
      <img src={image} alt={title} className={styles.tovarImg} />
      <div className={styles.tovarTextLogo}>{title}</div>
      <div className={styles.priceAndLoverWrapper}>
        <div className={styles.tovarPrice}>{price} руб</div>
        <img src={likeIcon} className={styles.serdechko} alt="like" />
      </div>
      <div className={styles.zakazDate}>дата заказа: {orderDate}</div>
      <button className={styles.byeButton}>Заказать</button>
    </div>
  );
};


export default ProductCardDate;