import styles from './sorter_by.module.css';

function Sorter() {
  return (
    <div className={styles.sorterWrapper}>
      <div className={styles.sortLogo}>Сортировать по</div>
      <div className={styles.buttonsWrapper}>
        <button className={styles.buttonSort}>Название</button>
        <button className={styles.buttonSort}>Цена</button>
        <button className={styles.buttonSort}>Актуальные</button>
      </div>
    </div>
  );
}

export default Sorter;