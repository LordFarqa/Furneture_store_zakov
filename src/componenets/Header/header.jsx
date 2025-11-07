import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './header.module.css';
import logo from '../../assets/images/logo_2.svg';
import cart from '../../assets/images/cart.svg';

const Header = ({ cartCount = 0 }) => {
  const navigate = useNavigate();

  return (
    <header className={styles.headerWrapper}>
      <div className={styles.header_content}>
        {/* Логотип — кликабелен */}
        <div
          className={styles.logo_wrapper}
          onClick={() => navigate('/')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') navigate('/'); }}
          aria-label="Перейти на главную"
        >
          <img src={logo} alt="logo" />
        </div>

        {/* Навигационные кнопки */}
        <button
          className={styles.header_button_border}
          onClick={() => navigate('/purchased')}
          aria-label="Личный кабинет"
          type="button"
        >
          Личный кабинет
        </button>

        <button
          className={styles.header_button}
          onClick={() => navigate('/favorites')}
          aria-label="Избранное"
          type="button"
        >
          Избранное
        </button>

        <button
          className={styles.header_button_border}
          onClick={() => navigate('/catalog')}
          aria-label="Каталог"
          type="button"
        >
          Каталог
        </button>

        <button
          className={styles.header_button_special}
          onClick={() => navigate('/about')}
          aria-label="О нас"
          type="button"
        >
          О нас
        </button>

        {/* Новая кнопка — демонстрация API */}
        <button
          className={styles.header_button}
          onClick={() => navigate('/api-demo')}
          aria-label="Демо API"
          type="button"
          style={{ marginLeft: 6 }}
        >
          API
        </button>

        {/* Корзина — ведёт на /cart */}
        <div className={styles.cart_wrapper}>
          <button
            className={styles.cart_button}
            onClick={() => navigate('/cart')}
            aria-label="Открыть корзину"
            title="Корзина"
            type="button"
          >
            <img className={styles.product_car} src={cart} alt="cart" />
            <span className={styles.cart_count}>{cartCount > 0 ? cartCount : ''}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
