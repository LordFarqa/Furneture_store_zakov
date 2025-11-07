import React from 'react';
import styles from './tovar_card_order_lider.module.css';
import like from '../../../assets/images/Лайк.svg';
import test_mebil from '../../../assets/images/Тестовая_мебель_1.jpg.png';

const OrderLiderTovarCard = () => {
  return (
    <div className={styles.main_product_card}>
        <img src={test_mebil} className={styles.main_product_image} alt="товар"/>
        <div className={styles.main_product_info}>
            <h3 className={styles.main_product_title}>"Белла" - Тумба с центральным пеналом</h3>
            <div className={styles.main_product_price}>30 000 руб</div>
            <div className={styles.main_product_actions}>
                <button className={styles.main_buy_button}>В корзину</button>
                <button className={styles.main_wishlist_button}>
                    <img src={like} alt="В избранное"/>
                </button>
            </div>
        </div>
    </div>
  );
};

export default OrderLiderTovarCard;