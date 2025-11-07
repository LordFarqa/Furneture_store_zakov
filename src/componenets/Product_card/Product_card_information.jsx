import React from 'react';
import styles from './product_card_information.module.css';

const ProductCard = () => {
  return (
    <div className={styles.tovarCardLogoWrapper}>
      <div className={styles.tovarCardLogo}>
        <div className={styles.tovarCardLogoText}>
          "Белла" - Тумба с центральным пеналом
        </div>
      </div>
    </div>
  );
};

export default ProductCard;