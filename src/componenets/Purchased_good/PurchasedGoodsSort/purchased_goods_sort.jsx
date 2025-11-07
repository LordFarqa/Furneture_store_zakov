import React from 'react';
import styles from '../PurchasedGoodsSort/purchased_goods_sort.module.css';

const SortSelect = () => {
    return (
        <div className={styles.categoriesWrapper}>
            <div className="container mt-5">
                <div className={styles.formGroup}>
                    <select className={styles.customSelectOr} id="exampleSelect">
                        <option selected>Сначала новые</option>
                        <option value="1">Сначала старые</option>
                        <option value="2">Сначала дешевые</option>
                        <option value="3">Сначала дорогие</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default SortSelect;