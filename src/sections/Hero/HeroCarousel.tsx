import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import heroImage from '../../assets/hero.png';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import styles from './HeroCarousel.module.scss';

// Slide reale (hero.png) + slide placeholder in attesa di altri screenshot autentici
const PLACEHOLDER_SLIDES = [
  'Screenshot capitolo 2 — asset da definire',
  'Screenshot capitolo 3 — asset da definire',
];

export default function HeroCarousel() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, A11y]}
      navigation
      pagination={{ clickable: true }}
      loop
      autoplay={
        prefersReducedMotion
          ? false
          : { delay: 4000, disableOnInteraction: false }
      }
      className={styles.swiper}
    >
      <SwiperSlide>
        <img
          src={heroImage}
          alt="LEVEL UP! - Avventura pixel art"
          className={styles.image}
        />
      </SwiperSlide>

      {PLACEHOLDER_SLIDES.map((label) => (
        <SwiperSlide key={label}>
          <div className={styles.placeholderSlide} role="img" aria-label={label}>
            <p className={styles.placeholderLabel}>{label}</p>
            <p className={styles.placeholderHint}>Placeholder — asset da definire</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
