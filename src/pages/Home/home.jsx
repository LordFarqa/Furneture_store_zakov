import Header from '../../componenets/Header/header';
import Footer from '../../componenets/Footer/footer';
//import Main from '../../componenets/Main/Main';
import styles from '../../componenets/Bode/bode.module.css';
//import Carousel from '../../componenets/HomePageMain/main_first_slader/first_slider';
import Main from '../../componenets/HomePageMain/home_page_main.jsx'
//<Main />
function Home() {
  return (
    <div className={styles.bode}>
      <Header />
        <Main />
      <Footer />
    </div>
  );
}

export default Home;