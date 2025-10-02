import React, { useRef, useEffect } from "react";
import gallery1Big from "../../assets/images/gallery/gallery-1-big.jpg";
import gallery1Sm from "../../assets/images/gallery/gallery-1-sm.jpg";
import gallery2Big from "../../assets/images/gallery/gallery-2-big.jpg";
import gallery2Sm from "../../assets/images/gallery/gallery-2-sm.jpg";
import gallery3Big from "../../assets/images/gallery/gallery-3-big.jpg";
import gallery3Sm from "../../assets/images/gallery/gallery-3-sm.jpg";
import gallery4Big from "../../assets/images/gallery/gallery-4-big.jpg";
import gallery4Sm from "../../assets/images/gallery/gallery-4-sm.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import type { Swiper as SwiperType } from 'swiper';

const Gallery = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const [swiperInstance, setSwiperInstance] = React.useState<SwiperType | null>(null);

  const slides = [
    { big: gallery1Big, sm: gallery1Sm, alt: "gallery1sm" },
    { big: gallery2Big, sm: gallery2Sm, alt: "gallery2sm" },
    { big: gallery3Big, sm: gallery3Sm, alt: "gallery3sm" },
    { big: gallery4Big, sm: gallery4Sm, alt: "gallery4sm" },
    { big: gallery1Big, sm: gallery1Sm, alt: "gallery1sm" },
    { big: gallery2Big, sm: gallery2Sm, alt: "gallery2sm" },
  ];

  useEffect(() => {
    if (
      swiperInstance &&
      prevRef.current &&
      nextRef.current &&
      // @ts-ignore
      swiperInstance.params.navigation
    ) {
      // @ts-ignore
      swiperInstance.params.navigation.prevEl = prevRef.current;
      // @ts-ignore
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.destroy();
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance, prevRef, nextRef]);

  return (
    <div className="image-gallery">
      <div className="auto-container">
        <div className="title-box centered">
          <div className="subtitle">
            <span>Gallery</span>
          </div>
          <h2>Restoria Gallery</h2>
        </div>
        <div style={{ position: 'relative', width: '100%' }}>
          <Swiper
            modules={[Navigation]}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            onSwiper={setSwiperInstance}
            loop={true}
            slidesPerView={2} 
            centeredSlides={true}
            spaceBetween={30}
            style={{ width: "100%", minHeight: 477 }}
          >
            {slides.map((slide, idx) => (
              <SwiperSlide
                key={idx}
                className="gallery-swiper-slide"
              >
                <div className="gallery-block">
                  <a
                    className="lightbox-image"
                    data-fancybox="gallery"
                    href={slide.big}
                    data-discover="true"
                  >
                    <img
                      src={slide.sm}
                      alt={slide.alt}
                      className="gallery-block-image"
                    />
                  </a>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="owl-nav">
            <button
              type="button"
              role="presentation"
              className="owl-prev"
              ref={prevRef}
            >
              <span className="icon fa-light fa-angle-left"></span>
            </button>
            <button
              type="button"
              role="presentation"
              className="owl-next"
              ref={nextRef}
            >
              <span className="icon fa-light fa-angle-right"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;