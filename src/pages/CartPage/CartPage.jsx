import React from 'react';
import CartHeader from '../../componenets/cart_header/CartHeader.jsx';
import CartItem from '../../componenets/CartItem/CartItem.jsx';
import OrderSummary from '../../componenets/OrderSumary/OrderSumary.jsx';
import Footer from '../../componenets/Footer/footer.jsx';
import styles from './CartPage.module.css';
import Header from '../../componenets/Header/header.jsx'

const CartPage = () => {
  const cartItems = [
    {
      id: 1,
      name: '"Белла" - Тумба с центральным пеналом',
      image: '../assets/images/Тестовая_мебель_1.jpg.png',
      price: 30000,
      date: '08.05.2023'
    },
    {
      id: 2,
      name: '"Белла" - Тумба с центральным пеналом',
      image: '../assets/images/Тестовая_мебель_1.jpg.png',
      price: 30000,
      date: '08.05.2023'
    }
  ];

  return (
    <div className={styles.body}>
      <Header />
      <main className={styles.main}>
        <div className={styles.cartContainer}>
          <div className={styles.cartItemsWrapper}>
            <CartHeader />
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          
          <div className={styles.orderSummaryWrapper}>
            <OrderSummary totalItems={2} totalPrice={60000} discount={0} />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CartPage;