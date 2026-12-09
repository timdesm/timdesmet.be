"use client";

import type { CaseVisual } from "@/data/homepage";
import Image from "next/image";
import React from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-fade";

type CaseMediaSliderProps = {
  images: CaseVisual[];
  /**
   * "card": passive crossfade that cycles on its own (the card itself is the click target).
   * "dialog": manual slider with swipe, arrows and dots.
   */
  variant: "card" | "dialog";
  sizes?: string;
  priority?: boolean;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

export default function CaseMediaSlider({ images, variant, sizes, priority }: CaseMediaSliderProps) {
  const [swiper, setSwiper] = React.useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const isCard = variant === "card";
  const rootClass = `positioning-case-media positioning-case-media--${variant}`;

  if (images.length === 0) {
    return null;
  }

  if (images.length === 1) {
    const [image] = images;

    return (
      <div className={rootClass}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="positioning-case-media__image"
        />
      </div>
    );
  }

  const autoplay = isCard && !reducedMotion ? { delay: 4200, disableOnInteraction: false } : false;

  return (
    <div className={rootClass}>
      <Swiper
        key={autoplay ? "autoplay" : "static"}
        className="positioning-case-media__swiper"
        modules={[A11y, Autoplay, EffectFade]}
        effect={isCard ? "fade" : "slide"}
        fadeEffect={{ crossFade: true }}
        speed={isCard ? 1100 : 600}
        loop={isCard}
        autoplay={autoplay}
        allowTouchMove={!isCard}
        grabCursor={!isCard}
        spaceBetween={isCard ? 0 : 16}
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
      >
        {images.map((image, index) => (
          <SwiperSlide key={image.src}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={sizes}
              priority={priority && index === 0}
              className="positioning-case-media__image"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {isCard ? (
        <div className="positioning-case-media__dots" aria-hidden="true">
          {images.map((image, index) => (
            <span key={image.src} className={index === activeIndex ? "is-active" : undefined} />
          ))}
        </div>
      ) : (
        <div className="positioning-case-media__controls">
          <button
            type="button"
            className="positioning-case-media__arrow"
            onClick={() => swiper?.slidePrev()}
            disabled={activeIndex === 0}
            aria-label="Previous visual"
          >
            <i className="ph ph-arrow-left" />
          </button>

          <div className="positioning-case-media__dots">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className={index === activeIndex ? "is-active" : undefined}
                onClick={() => swiper?.slideTo(index)}
                aria-label={`Show visual ${index + 1} of ${images.length}`}
                aria-current={index === activeIndex}
              />
            ))}
          </div>

          <button
            type="button"
            className="positioning-case-media__arrow"
            onClick={() => swiper?.slideNext()}
            disabled={activeIndex === images.length - 1}
            aria-label="Next visual"
          >
            <i className="ph ph-arrow-right" />
          </button>
        </div>
      )}
    </div>
  );
}
