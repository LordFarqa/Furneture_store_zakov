import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../store/slices/hooks.js";
import { fetchProducts } from "../../../store/slices/productsSlice";
import ProductCard from "../../../shared/ui/productCard/ProductCard.jsx";
import styles from "./HomePageMain.module.css";
import heroImage from "../../../images/director's_office.png";

const HomePageMain = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items || []);
  const loading = useAppSelector((state) => state.products.loading);
  const error = useAppSelector((state) => state.products.error);

  const [displayedProducts, setDisplayedProducts] = useState([]);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  useEffect(() => {
    if (products.length > 0) {
      const shuffled = [...products].sort(() => Math.random() - 0.5);
      setDisplayedProducts(shuffled.slice(0, 8));
    }
  }, [products]);

  const categories = [
    { id: "all", name: "Все товары" },
    { id: "chairs", name: "Стулья" },
    { id: "tables", name: "Столы" },
    { id: "sofas", name: "Диваны" },
    { id: "wardrobes", name: "Шкафы" },
    { id: "beds", name: "Кровати" },
  ];

  const features = [
    { icon: "🚚", title: "Бесплатная доставка", desc: "При заказе от 5000₽" },
    { icon: "💰", title: "Рассрочка 0%", desc: "До 12 месяцев" },
    { icon: "🏷️", title: "Акции и скидки", desc: "Постоянные распродажи" },
    { icon: "🔄", title: "Легкий возврат", desc: "В течение 30 дней" },
  ];

  return (
    <div className={styles.main_html}>
      
      <section className={styles.hero_section}>
        <div className={styles.hero_content}>
          <h1 className={styles.hero_title}>
            Мебель для вашего дома<br />
            <span className={styles.hero_highlight}>со скидкой до 40%</span>
          </h1>
          <p className={styles.hero_subtitle}>
            Более 1000 моделей мебели с бесплатной доставкой по России
          </p>
          <Link to="/catalog" className={styles.hero_button}>
            Смотреть каталог
          </Link>
        </div>
        <div className={styles.hero_image}>
          <img src={heroImage} alt="Интерьер" />
        </div>
      </section>


      <section className={styles.features_section}>
        <div className={styles.features_container}>
          {features.map((feature, index) => (
            <div key={index} className={styles.feature_card}>
              <div className={styles.feature_icon}>{feature.icon}</div>
              <div className={styles.feature_content}>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.categories_section}>
        <div className={styles.section_header}>
          <h2 className={styles.section_title}>Популярные категории</h2>
          <Link to="/catalog" className={styles.view_all}>
            Все категории →
          </Link>
        </div>
        <div className={styles.categories_grid}>
          {categories.slice(1).map((category) => (
            <Link
              key={category.id}
              to={`/catalog?category=${category.id}`}
              className={styles.category_card}
            >
              <div className={styles.category_image}>
                <div className={styles.category_overlay}></div>
              </div>
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>


      <section className={styles.products_section}>
        <div className={styles.section_header}>
          <h2 className={styles.section_title}>Лидеры продаж</h2>
          <div className={styles.section_controls}>
            <Link to="/catalog" className={styles.view_all}>
              Все товары →
            </Link>
          </div>
        </div>

        {loading && <div className={styles.loading}>Загрузка...</div>}
        {error && <div className={styles.error}>Ошибка загрузки: {error}</div>}

        {!loading && !error && (
          <div className={styles.products_grid}>
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                title={product.title}
                price={product.price}
              />
            ))}
          </div>
        )}
      </section>


      <section className={styles.promo_section}>
        <div className={styles.promo_content}>
          <h2>Скидка 20% на первую покупку</h2>
          <p>Зарегистрируйтесь и получите промокод на первую покупку</p>
          <Link to="/register" className={styles.promo_button}>
            Зарегистрироваться
          </Link>
        </div>
      </section>


      <section className={styles.products_section}>
        <div className={styles.section_header}>
          <h2 className={styles.section_title}>Новинки</h2>
        </div>

        {!loading && !error && (
          <div className={styles.products_grid}>
            {products.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                title={product.title}
                price={product.price}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePageMain;
