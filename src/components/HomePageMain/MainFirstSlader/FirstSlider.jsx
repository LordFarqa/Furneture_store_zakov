import $ from 'jquery';

import 'popper.js';

import React from 'react';
import styles from './first_slider.module.css';
import '../../../libra/bootstrap-4.5.3-dist/css/bootstrap.css';
import '../../../libra/bootstrap-4.5.3-dist/css/bootstrap-grid.css';
import '../../../libra/slick-1.8.1/slick/slick.css';
import '../../../libra/slick-1.8.1/slick/slick-theme.css';

import bath_room_img from '../../../assets/images/ванная комната.jpg.png';
import gray_interier_img from '../../../assets/images/interier_grAY.jpg';
import boss_cabinet from '../../../assets/images/Кабинет руководителя.jpg.png'

import "https://ajax.googleapis.com/ajax/libs/jquery/2.2.0/jquery.min.js"
import "//code.jquery.com/jquery-1.11.0.min.js"
import "//code.jquery.com/jquery-migrate-1.2.1.min.js"
import "../../../libra/slick-1.8.1/slick/slick.js"
import "../../../libra/bootstrap-4.5.3-dist/js/bootstrap.js" 

window.jQuery = $;
window.$ = $;

const Carousel = () => {
  return (
    <div className={styles.carousel_grid_wrapper}>
      <div id="myCarousel" className={`carousel slide ${styles.carousel_slide}`} data-ride="carousel">
        <ol className="carousel-indicators">
          <li data-target="#myCarousel" data-slide-to="0" className="active"></li>
          <li data-target="#myCarousel" data-slide-to="1"></li>
          <li data-target="#myCarousel" data-slide-to="2"></li>
        </ol>
        <div className="carousel-inner">
          <div className={`carousel-item active ${styles.carousel_item}`}>
            <img src={bath_room_img} className="d-block w-100" alt="Мебель для офиса" />
            <div className="container">
              <div className={`carousel-caption text-left ${styles.carousel_caption}`}>
                <h1>Мебель для офиса</h1>
              </div>
            </div>
          </div>
          <div className={`carousel-item ${styles.carousel_item}`}>
            <img src={gray_interier_img} className="d-block w-100" alt="Качественная фурнитура" />
            <div className="container">
              <div className={`carousel-caption ${styles.carousel_caption}`}>
                <h1>Качественная фурнитура</h1>
              </div>
            </div>
          </div>
          <div className={`carousel-item ${styles.carousel_item}`}>
            <img src={boss_cabinet} className="d-block w-100" alt="Уютный интерьер" />
            <div className="container">
              <div className={`carousel-caption text-right ${styles.carousel_caption}`}>
                <h1>Уютный интерьер</h1>
              </div>
            </div>
          </div>
        </div>
        <a className={`carousel-control-prev ${styles.carousel_control_prev}`} href="#myCarousel" role="button" data-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="sr-only">Previous</span>
        </a>
        <a className={`carousel-control-next ${styles.carousel_control_next}`} href="#myCarousel" role="button" data-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="sr-only">Next</span>
        </a>
      </div>
    </div>
  );
};

export default Carousel;