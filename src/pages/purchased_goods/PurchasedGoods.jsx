import React from 'react';
import Header from '../../componenets/Header/header.jsx';
import Footer from '../../componenets/Footer/footer.jsx';
import ProductCard from '../../componenets/Purchased_good/DateProductCard/purchased_date_tovar_card.jsx';
import SortSelect from '../../componenets/Purchased_good/PurchasedGoodsSort/purchased_goods_sort.jsx';
import styles from '../purchased_goods/PurchasedGoods.module.css';
import testimage from '../../assets/images/Тестовая_мебель_1.jpg.png'

const PurchasedProducts = () => {
    const products = Array(8).fill({
        image: testimage,
        title: '"Белла" - Тумба с центральным пеналом',
        price: '30000',
        orderDate: '5 апреля'
      });
    
      return (
        <div className={styles.body}>
          <Header />
          <main className={styles.main}>
            <div className={styles.c4Wrapper}>
              <div className={styles.byeTovarsLogoOr}>Купленные товары</div>
              <SortSelect/>
              <div className={styles.byeTovarsWrapper}>
                {products.map((product, index) => (
                  <ProductCard 
                    key={index}
                    image={product.image}
                    title={product.title}
                    price={product.price}
                    orderDate={product.orderDate}
                  />
                ))}
              </div>
            </div>
          </main>
          <Footer />
        </div>
      );
    };
  
  export default PurchasedProducts;