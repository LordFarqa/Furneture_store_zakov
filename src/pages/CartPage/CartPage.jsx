import React from "react";
import CartHeader from "../../components/CartHeader/CartHeader.jsx";
import CartItem from "../../components/CartItem/CartItem.jsx";
import OrderSummary from "../../components/OrderSumary/OrderSumary.jsx";
import styles from "./CartPage.module.css";

const CartPage = () => {
  const cartItems = [
    {
      id: 1,
      name: '"Белла" - Тумба с центральным пеналом',
      image: "../assets/images/Тестовая_мебель_1.jpg.png",
      price: 30000,
      date: "08.05.2023",
    },
    {
      id: 2,
      name: '"Белла" - Тумба с центральным пеналом',
      image: "../assets/images/Тестовая_мебель_1.jpg.png",
      price: 30000,
      date: "08.05.2023",
    },
  ];

  return (
    <div className={styles.body}>
      <main className={styles.main}>
        <div className={styles.cartContainer}>
          <div className={styles.cartItemsWrapper}>
            <CartHeader />
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className={styles.orderSummaryWrapper}>
            <OrderSummary totalItems={2} totalPrice={60000} discount={0} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default CartPage;
