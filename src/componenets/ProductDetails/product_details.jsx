import React from 'react';
import styles from './pruduct_details.module.css';
import like from '../../assets/images/Лайк.svg';

const ProductDetails = ({ product }) => {
  if (!product) return null;

  return (
    <div className={styles.moreInformationWrapper}>

      {/* Картинка товара из API */}
      <img
        src={product.image}
        className={styles.moreInformationImg}
        alt={product.title}
      />

      <div className={styles.productDetailsPriceAndFavoritesWrapper}>

        <div className={styles.priceFavorWrapper}>
          {/* Цена */}
          <div className={styles.tovarMoreInformationPrice}>
            Цена : {product.price} $
          </div>

          {/* Like */}
          <div className={styles.tovarMoreInformationFavor}>
            <img src={like} alt="like" />
          </div>
        </div>

        {/* Счётчик и кнопка в корзину */}
        <div className={styles.counterWrapper}>
          <div className={styles.quantityCounter}>
            <button className={`${styles.counterBtn} ${styles.minus}`}>-</button>
            <input
              type="number"
              defaultValue="1"
              min="1"
              className={styles.counterInput}
            />
            <button className={`${styles.counterBtn} ${styles.plus}`}>+</button>
          </div>

          <button className={styles.byeButton}>
            В корзину
          </button>
        </div>

        {/* Характеристики (description из API) */}
        <div className={styles.characteristics}>
          {product.description}
        </div>
        
      </div>
    </div>
  );
};

export default ProductDetails;
