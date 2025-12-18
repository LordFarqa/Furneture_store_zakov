import React from "react";
import styles from "./SortSelect.module.css";

const SortSelect = () => {
  return (
    <div className={styles.categoriesWrapper}>
      <div className="container mt-5">
        <div className={styles.formGroup}>
          <select className={styles.customSelectOr} id="exampleSelect">
            <option selected></option>
            <option value="1"></option>
            <option value="2"></option>
            <option value="3"></option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SortSelect;
