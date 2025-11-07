import React from 'react';
import styles from './Spinner.module.css';

const Spinner = () => (
  <div className={styles.center}>
    <div className={styles.spinner} aria-hidden="true"></div>
    <div>Загрузка...</div>
  </div>
);

export default Spinner;
