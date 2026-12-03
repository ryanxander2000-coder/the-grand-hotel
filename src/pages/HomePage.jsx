import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import useHeroAnimation from '../hooks/useHeroAnimation';
import useSectionReveals from '../hooks/useSectionReveals';
import { Link } from 'react-router-dom';

function HomePage({ navigationRef }) {
  const heroRef = useRef(null);
  const experienceRef = useRef(null);
  const menuSectionRef = useRef(null);

  useHeroAnimation(heroRef, navigationRef);
  useSectionReveals(experienceRef, menuSectionRef);

  return (
    <>
      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-image" />

        <div className="hero-shade" />

        <div className="hero-content">
          <div className="hero-eyebrow hero-entrance-eyebrow">
            <span className="eyebrow-line" />
            AN ART OF DINING · EST. 2026
            <span className="eyebrow-line" />
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line hero-entrance-title-line">Where flavour</span>
            <span className="hero-title-line hero-entrance-title-line title-indent">
              becomes <em>art.</em>
            </span>
          </h1>

          <p className="hero-description hero-entrance-description">
            An evening of extraordinary flavours, thoughtful craftsmanship
            and moments made to linger.
          </p>

          <div className="hero-actions">
            <Link to="/reservation" className="button-primary hero-entrance-cta">
              Discover the experience
              <ArrowUpRight size={17} />
            </Link>
            <Link to="/menu" className="button-primary hero-entrance-cta hero-menu-cta">
              Explore our menu
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-location">
            <span className="location-dot" />
            SOUTH INDIA · FOUR DESTINATIONS
          </div>
          <Link to="/#experience" className="scroll-indicator">
            SCROLL TO DISCOVER <ArrowDown size={14} />
          </Link>
          <div className="hero-index">01 <span>/</span> 06</div>
        </div>

        <div className="hero-vertical-label">A TABLE BEYOND EXPECTATION</div>
      </section>

      <section className="intro-section" id="experience" ref={experienceRef}>
        <div className="intro-kicker experience-reveal">THE GRAND TABLE PHILOSOPHY</div>
        <h2 className="experience-reveal">
          More than a meal.
          <br />
          <em>A moment worth remembering.</em>
        </h2>
        <p className="experience-reveal">
          Every plate tells a story. Every detail has a purpose.
          Step into a world where exceptional ingredients meet
          imagination, and dining becomes an experience.
        </p>
      </section>

      <section className="preview-section" id="menu" ref={menuSectionRef}>
        <div className="preview-copy">
          <span className="section-kicker menu-reveal-copy">A TASTE OF THE EXTRAORDINARY</span>
          <h2 className="menu-reveal-copy">Crafted with <em>intention.</em></h2>
          <p className="menu-reveal-copy">
            A considered collection of flavours, textures and seasonal
            inspirations. Our menu is designed to surprise, delight
            and bring people together.
          </p>
          <Link to="/menu" className="button-primary">
            Explore the menu <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="preview-image menu-reveal-image" />
      </section>
    </>
  );
}

export default HomePage;
