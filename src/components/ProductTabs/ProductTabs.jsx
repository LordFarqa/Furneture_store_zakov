import React from "react";
import styles from "./ProductTabs.module.css";
import like from "../../assets/images/Лайк.svg";

const ProductDetails = ({ product }) => {
  return (
    <div className={styles.moreInformationWrapper}>
      <img src={product.image} className={styles.moreInformationImg} />

      <div className={styles.productDetailsPriceAndFavoritesWrapper}>
        <div className={styles.priceFavorWrapper}>
          <div className={styles.tovarMoreInformationPrice}>
            Цена: {product.price} $
          </div>
          <div className={styles.tovarMoreInformationFavor}>
            <img src={like} alt="like" />
          </div>
        </div>

        <div className={styles.counterWrapper}>
          <div className={styles.quantityCounter}>
            <button className={`${styles.counterBtn} ${styles.minus}`}>
              -
            </button>
            <input
              type="number"
              value="1"
              min="1"
              className={styles.counterInput}
              readOnly
            />
            <button className={`${styles.counterBtn} ${styles.plus}`}>+</button>
          </div>
          <button className={styles.byeButton}>В корзину</button>
        </div>

        <div className={styles.characteristics}>{product.description}</div>
      </div>
    </div>
  );
};

export default ProductDetails;
