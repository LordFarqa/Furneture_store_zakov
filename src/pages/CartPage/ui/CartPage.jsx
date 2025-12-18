import React from "react";
import { CartHeader, CartItem, OrderSummary } from "../../../widgets/cart/index";
import styles from "./CartPage.module.css";

import { useAppSelector } from "../../../store/slices/hooks";
import { selectTotalPrice, selectTotalItems } from "../../../entities/cart/model/selectors";

const CartPage = () => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const totalPrice = useAppSelector(selectTotalPrice);
  const totalItems = useAppSelector(selectTotalItems);

  return (
    <div className={styles.body}>
      <main className={styles.main}>
        <div className={styles.cartContainer}>
          <div className={styles.cartItemsWrapper}>
            <CartHeader />
            {cartItems.length === 0 && <p>В корзине пока ничего нет</p>}
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className={styles.orderSummaryWrapper}>
            <OrderSummary totalItems={totalItems} totalPrice={totalPrice} discount={0} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default CartPage;
