import React, { useEffect } from "react";
import styles from "./HomePageMain.module.css";
import OrderLiderTovarCard from "./OrderSlidersMainSlider/OrderLiderTovar.jsx";

const Main = () => {
  return (
    <main className={styles.main_html}>
      <div className={`${styles.main_slider} ${styles.leaders_slider}`}>
        <div className={styles.slider_container}>
          <OrderLiderTovarCard />
          <OrderLiderTovarCard />
          <OrderLiderTovarCard />
          <OrderLiderTovarCard />
          <OrderLiderTovarCard />
          <OrderLiderTovarCard />
        </div>
      </div>
    </main>
  );
};

export default Main;
