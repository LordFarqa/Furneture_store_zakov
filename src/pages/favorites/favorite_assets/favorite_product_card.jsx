import React from 'react';
import styles from '../../../componenets/Purchased_good/DateProductCard/purchased_date_tovar_card.module.css';


import likeIconActive from '../../../assets/images/Лайк_aktiv.svg';
import image from '../../../assets/images/Тестовая_мебель_1.jpg.png';

const ProductCardLike= ({ title, price, orderDate }) => {
  return (
    <div className={styles.tovarCard}>
      <img src={image} alt={title} className={styles.tovarImg} />
      <div className={styles.tovarTextLogo}>{title}</div>
      <div className={styles.priceAndLoverWrapper}>
        <div className={styles.tovarPrice}>{price} руб</div>
        <img src={likeIconActive} className={styles.serdechko} alt="like" />
      </div>
      <button className={styles.byeButton}>Заказать</button>
    </div>
  );
};


export default ProductCardLike;