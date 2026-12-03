
import { useRef } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import useHeroAnimation from './hooks/useHeroAnimation';
import './App.css';

function App() {
  const heroRef = useRef(null);
  const navigationRef = useRef(null);
  const menuRef = useRef(null);

  useHeroAnimation(heroRef, navigationRef);

  const toggleMenu = () => {
    if (!menuRef.current) return;
    menuRef.current.classList.toggle('mobile-open');
  };

  const closeMenu = () => {
    menuRef.current?.classList.remove('mobile-open');
  };

  return (
    <main>
      <header className="site-header">
        <div className="nav-inner hero-entrance-nav" ref={navigationRef}>
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">GT</span>
            <span className="brand-name">
              THE GRAND TABLE
              <small>AN EXPERIENCE IN FINE DINING</small>
            </span>
          </a>

          <nav className="desktop-nav">
            <a className="active" href="#home">Home</a>
            <a href="#experience">Experience</a>
            <a href="#menu">Menu</a>
            <a href="#reviews">Reviews</a>
            <a href="#branches">Branches</a>
          </nav>

          <a className="nav-reserve" href="#reservation">
            Reserve a table <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle navigation"
          >
            <Menu size={23} />
          </button>
        </div>

        <div className="mobile-nav" ref={menuRef}>
          <button className="mobile-close" onClick={closeMenu} aria-label="Close menu">
            <X size={23} />
          </button>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#reviews" onClick={closeMenu}>Reviews</a>
          <a href="#branches" onClick={closeMenu}>Branches</a>
          <a href="#reservation" onClick={closeMenu}>Reservations</a>
        </div>
      </header>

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
            <a href="#reservation" className="button-primary hero-entrance-cta">
              Discover the experience
              <ArrowUpRight size={17} />
            </a>
            <a href="#menu" className="button-text hero-entrance-cta">
              Explore our menu
              <span />
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-location">
            <span className="location-dot" />
            SOUTH INDIA · FOUR DESTINATIONS
          </div>
          <a href="#experience" className="scroll-indicator">
            SCROLL TO DISCOVER <ArrowDown size={14} />
          </a>
          <div className="hero-index">01 <span>/</span> 06</div>
        </div>

        <div className="hero-vertical-label">A TABLE BEYOND EXPECTATION</div>
      </section>

      <section className="intro-section" id="experience">
        <div className="intro-kicker">THE GRAND TABLE PHILOSOPHY</div>
        <h2>
          More than a meal.
          <br />
          <em>A moment worth remembering.</em>
        </h2>
        <p>
          Every plate tells a story. Every detail has a purpose.
          Step into a world where exceptional ingredients meet
          imagination, and dining becomes an experience.
        </p>
      </section>

      <section className="preview-section" id="menu">
        <div className="preview-copy">
          <span className="section-kicker">A TASTE OF THE EXTRAORDINARY</span>
          <h2>Crafted with <em>intention.</em></h2>
          <p>
            A considered collection of flavours, textures and seasonal
            inspirations. Our menu is designed to surprise, delight
            and bring people together.
          </p>
          <a href="#reservation" className="button-primary">
            Explore the menu <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="preview-image" />
      </section>

      <footer className="site-footer">
        <span>THE GRAND TABLE</span>
        <span>AN EXPERIENCE IN FINE DINING</span>
        <span>© 2026 THE GRAND TABLE · DEMONSTRATION WEBSITE</span>
      </footer>
    </main>
  );
}

export default App;
