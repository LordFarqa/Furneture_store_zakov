import React from 'react';
import Header from '../Header/header.jsx';
import Categories from '../catalog/catalog_components/categories/categories.jsx';
import Sorter from '../catalog/catalog_components/sorter_wrapper/sorter_by.jsx';
import ProductCard from '../catalog/catalog_components/catalog_product_card/catalog_product_card.jsx';
import Footer from '../Footer/footer.jsx';
import './catalog.css';

function CatalogPage() {
  const products = Array(8).fill({
    name: '"Белла" - Тумба с центральным пеналом',
    price: '30000 руб',
    image: '/assets/images/Тестовая_мебель_1.jpg.png'
  });

  return (
    <div className="body">
      <Header />
      <main className="main_style">
        <Categories />
        <Sorter />
        <div className="catalogWrapper">
          {products.map((product, index) => (
            <ProductCard 
              key={index}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default CatalogPage;