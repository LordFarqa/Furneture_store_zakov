import React, { useMemo, useState } from "react";
import styles from "./ProductTabs.module.css";

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState("description"); // description | specs

  const specs = useMemo(() => {
    if (!product || typeof product !== "object") return [];
    const blacklist = new Set(["id", "title", "price", "image", "description"]);
    return Object.entries(product)
      .filter(([k, v]) => !blacklist.has(k) && v !== undefined && v !== null)
      .map(([k, v]) => ({ key: k, value: String(v) }));
  }, [product]);

  return (
    <div className={styles.characteristicsWrapper}>
      

      
    </div>
  );
};

export default ProductTabs;
