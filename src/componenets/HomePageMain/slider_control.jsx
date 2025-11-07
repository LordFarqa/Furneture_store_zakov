import { useEffect } from 'react';
import $ from 'jquery';
import '../../libra/slick-1.8.1/slick/slick-theme.css';

const useSlider = (sliderClass, dotsClass) => {
  useEffect(() => {
    $(`.${sliderClass}`).slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      infinite: true,
      arrows: false,
      dots: true,
      appendDots: $(`.${dotsClass}`),
      responsive: [
        {
          breakpoint: 1200,
          settings: { slidesToShow: 3 }
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 2 }
        },
        {
          breakpoint: 480,
          settings: { slidesToShow: 1 }
        }
      ]
    });

    $(`.prev-${sliderClass}`).click(() => $(`.${sliderClass}`).slick('slickPrev'));
    $(`.next-${sliderClass}`).click(() => $(`.${sliderClass}`).slick('slickNext'));

    return () => {
      $(`.${sliderClass}`).slick('unslick');
    };
  }, [sliderClass, dotsClass]);
};

export default useSlider;