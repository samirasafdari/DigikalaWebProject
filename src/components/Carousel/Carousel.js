// src/components/Carousel.js
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Carousel = () => {
  const settings = {
    dots: true,              // نمایش دایره‌های پایین
    infinite: true,          // چرخش بی‌نهایت
    speed: 500,              // سرعت انیمیشن
    slidesToShow: 1,         // تعداد اسلاید قابل‌رؤیت
    slidesToScroll: 1,       // تعداد اسلایدی که در هر حرکت جابه‌جا می‌شود
    autoplay: true,          // شروع خودکار
    autoplaySpeed: 3000,     // هر ۳ ثانیه
  };

  return (
    <Slider {...settings}>
      <div>
        <img
          src="/images/44805bfada8d1ebafa06ec97dc7bbef2ba5a139d_1753862010.gif"
          alt="Slide 1"
          style={{ width: '100%', height: 300, objectFit: 'cover' }}
        />
      </div>

      <div>
        <img
          src="/images/74ddc2c5e5ac4cdf3429174a82871563d6cbc753_1754151663.webp"
          alt="Slide 2"
          style={{ width: '100%', height: 300, objectFit: 'cover' }}
        />
      </div>

      <div>
        <img
          src="/images/e47f4a8cfb0ed4939372d8c8f652825cec26d7e3_1754145181.webp"
          alt="Slide 3"
          style={{ width: '100%', height: 300, objectFit: 'cover' }}
        />
      </div>
    </Slider>
  );
};

export default Carousel;