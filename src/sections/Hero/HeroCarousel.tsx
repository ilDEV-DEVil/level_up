import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import ludovicaDesktop from '../../assets/hero-images/desktop/ludovica.png';
import ludovicaMobile from '../../assets/hero-images/mobile/ludovica.png';
import nimeshDesktop from '../../assets/hero-images/desktop/nimesh.png';
import nimeshMobile from '../../assets/hero-images/mobile/nimesh.png';
import michelaDesktop from '../../assets/hero-images/desktop/michela.png';
import michelaMobile from '../../assets/hero-images/mobile/michela.png';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import styles from './HeroCarousel.module.scss';

// Sotto i 768px (breakpoint "tablet" del progetto) si usa il crop verticale
// pensato per mobile, invece della stessa immagine panoramica rimpicciolita.
const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

const SLIDES = [
  { desktop: ludovicaDesktop, mobile: ludovicaMobile, alt: 'Ludovica, protagonista di un\'avventura LEVEL UP! in pixel art' },
  { desktop: nimeshDesktop, mobile: nimeshMobile, alt: 'Nimesh, protagonista di un\'avventura LEVEL UP! in pixel art' },
  { desktop: michelaDesktop, mobile: michelaMobile, alt: 'Michela, protagonista di un\'avventura LEVEL UP! in pixel art' },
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
      {SLIDES.map((slide) => (
        <SwiperSlide key={slide.alt}>
          <picture>
            <source media={MOBILE_MEDIA_QUERY} srcSet={slide.mobile} />
            <img src={slide.desktop} alt={slide.alt} className={styles.image} />
          </picture>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
