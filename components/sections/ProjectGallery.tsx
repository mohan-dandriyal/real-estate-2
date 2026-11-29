
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import { SectionTitle } from "@/components/common/SectionHeading";
import { galleryData } from "@/type/template.type";

import "swiper/css";
import "./ProjectGallery.css";

const gallery = galleryData;
const canLoop = gallery.items.length >= 4;

const EASE = [0.22, 1, 0.36, 1] as const;
const navigationButtonClass =
  "project-gallery-nav-button flex h-11 w-11 items-center justify-center rounded-full border border-[#805008] text-[#805008] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#805008] disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400";

export default function ProjectGallery() {
  const swiperRef = useRef<SwiperType | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(true);

  const reduceMotion = useReducedMotion();

  const updateSwiper = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  const goToSlide = (index: number) => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    if (canLoop) {
      swiper.slideToLoop(index);
    } else {
      swiper.slideTo(index);
    }
  };

  return (
    <section
      id={gallery.id}
      aria-labelledby="gallery-title"
      className="
        relative overflow-hidden
        border-t border-[#e8ded0] bg-[#faf7f1] text-[#102139] section-spacing
      "
    >
      <div
        className="
          page-container
        "
      >
        {/* ========================================
            SECTION HEADING
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: EASE,
          }}
          className="mb-7 sm:mb-9"
        >
          {/* SUBTITLE */}

          <div
            className="
              mb-3 flex items-center
              gap-3
            "
          >
            <span aria-hidden="true" className="h-px w-8 bg-[#805008]" />

            <span
              className="
                text-xs font-bold uppercase
                tracking-[0.19em] text-[#805008]
              "
            >
              {gallery.subtitle}
            </span>
          </div>

          {/* TITLE */}

          <div className="flex items-end justify-between gap-3">
            <SectionTitle id="gallery-title" className="min-w-0 text-[#102139]">
              {gallery.title}
            </SectionTitle>

            {gallery.items.length > 1 && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous gallery slide"
                  disabled={!canLoop && isBeginning}
                  onClick={() => swiperRef.current?.slidePrev()}
                  className={navigationButtonClass}
                >
                  <ArrowLeft size={21} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next gallery slide"
                  disabled={!canLoop && isEnd}
                  onClick={() => swiperRef.current?.slideNext()}
                  className={navigationButtonClass}
                >
                  <ArrowRight size={21} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* ========================================
            GALLERY SLIDER
        ======================================== */}

        <div>
          <Swiper
            modules={[Autoplay, Keyboard, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateSwiper(swiper);
            }}
            onSlideChange={updateSwiper}
            onResize={updateSwiper}
            slidesPerView={1.2}
            spaceBetween={12}
            centeredSlides
            speed={
              reduceMotion ? 0 : gallery.settings.speed
            }
            loop={canLoop}
            grabCursor
            watchSlidesProgress
            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}
            autoplay={
              gallery.settings.autoplay && !reduceMotion
                ? {
                    delay: gallery.settings.delay,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                    stopOnLastSlide: !canLoop,
                  }
                : false
            }
            breakpoints={{
              640: {
                slidesPerView: 1.33,
                spaceBetween: 16,
              },
              1024: {
                slidesPerView: 1.45,
                spaceBetween: 24,
              },
            }}
            className="project-gallery-swiper"
          >
            {gallery.items.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <SwiperSlide
                  key={item.id}
                  className="project-gallery-slide"
                >
                  <article
                    className="
                      group relative h-full w-full
                      overflow-hidden rounded bg-[#102139]
                    "
                  >
                    {/* ========================================
                        GALLERY IMAGE
                    ======================================== */}

                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="
                        (max-width: 640px) 84vw,
                        (max-width: 1024px) 75vw,
                        70vw
                      "
                      className="
                        object-cover object-center
                        transition-transform
                        duration-1000 ease-out
                        group-hover:scale-105
                        motion-reduce:transform-none
                      "
                    />

                    {/* DARK OVERLAY */}

                    <div
                      className={`
                        pointer-events-none
                        absolute inset-0
                        transition-opacity duration-700
                        bg-gradient-to-t
                        from-black/40 via-transparent
                        to-transparent
                        ${isActive ? "opacity-100" : "opacity-0"}
                      `}
                    />

                    {/* INACTIVE SLIDE CLICK AREA */}

                    {!isActive && (
                      <button
                        type="button"
                        aria-label={`View ${item.title}`}
                        onClick={() => goToSlide(index)}
                        className="
                          absolute inset-0 z-10
                          cursor-pointer
                        "
                      />
                    )}
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
