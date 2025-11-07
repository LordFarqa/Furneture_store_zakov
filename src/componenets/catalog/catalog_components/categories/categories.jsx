// Categories.jsx
import styles from '../categories/categories.module.css';

function Categories() {
  return (
    <div className={styles.categoriesWrapper}>
      <div className={`container ${styles.mt5}`}>
        <div className={styles.formGroup}>
          <select className={styles.customSelect} id="exampleSelect">
            <option selected>Мебель для офиса</option>
            <option value="1">Мебель для ванной комнаты</option>
            <option value="2">Мебель для гостинной</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Categories;