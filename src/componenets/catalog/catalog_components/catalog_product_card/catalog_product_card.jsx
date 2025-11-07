
import styles from '../catalog_product_card/catalog_product_card.module.css';
import test_furnature from '../../../../assets/images/Тестовая_мебель_1.jpg.png'
import like from '../../../../assets/images/Лайк.svg'

function ProductCard() {
  return (
    <div className={styles.tovarCard}>
      <img src={test_furnature} className={styles.tovarImg} alt="Мебель" />
      <div className={styles.tovarTextLogo}>"Белла" - Тумба с центральным пеналом</div>
      <div className={styles.priceAndLoverWrapper}>
        <div className={styles.tovarPrice}>30000 руб</div>
        <img src={like} className={styles.serdechko} alt="В избранное" />
      </div>
      <button className={styles.byeButton}>В корзину</button>
    </div>
  );
}

export default ProductCard;