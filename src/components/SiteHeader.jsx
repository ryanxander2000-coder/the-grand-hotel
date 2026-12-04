import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useReservation } from '../context/ReservationContext';
import { menuCategories } from '../data/menuItems';
import usePreOrder from '../hooks/usePreOrder';

function positionPill(event, setPill) {
  const container = event.currentTarget.closest('.desktop-nav, .mobile-nav');
  if (!container) return;

  const containerBounds = container.getBoundingClientRect();
  const linkBounds = event.currentTarget.getBoundingClientRect();
  const horizontalInset = 10;
  const verticalInset = 6;

  setPill({
    x: linkBounds.left - containerBounds.left - horizontalInset,
    y: linkBounds.top - containerBounds.top - verticalInset,
    width: linkBounds.width + horizontalInset * 2,
    height: linkBounds.height + verticalInset * 2
  });
}

function SiteHeader({ navigationRef }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopPill, setDesktopPill] = useState(null);
  const [mobilePill, setMobilePill] = useState(null);
  const { count, open } = usePreOrder();
  const { reservation } = useReservation();
  const { pathname } = useLocation();
  const isMenuPage = pathname === '/menu';

  const toggleMenu = () => {
    setMenuOpen((open) => !open);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setMobilePill(null);
  };

  const navClassName = ({ isActive }) => (isActive ? 'active' : undefined);
  const desktopPillHandlers = {
    onPointerEnter: (event) => positionPill(event, setDesktopPill),
    onFocus: (event) => positionPill(event, setDesktopPill)
  };
  const mobilePillHandlers = {
    onPointerEnter: (event) => positionPill(event, setMobilePill),
    onFocus: (event) => positionPill(event, setMobilePill)
  };

  const desktopPillStyle = desktopPill
    ? {
        opacity: 1,
        width: desktopPill.width,
        height: desktopPill.height,
        transform: `translate(${desktopPill.x}px, ${desktopPill.y}px)`
      }
    : undefined;

  const mobilePillStyle = mobilePill
    ? {
        opacity: 1,
        width: mobilePill.width,
        height: mobilePill.height,
        transform: `translate(${mobilePill.x}px, ${mobilePill.y}px)`
      }
    : undefined;

  return (
    <header className={`site-header${isMenuPage ? ' site-header-menu' : ' site-header-sticky'}`}>
      <div className="nav-inner hero-entrance-nav" ref={navigationRef}>
        <Link className="brand" to="/" onClick={closeMenu} aria-label="The Grand Table home">
          <span className="brand-mark">GT</span>
          <span className="brand-name">
            THE GRAND TABLE
            <small>AN EXPERIENCE IN FINE DINING</small>
          </span>
        </Link>

        <nav
          className="desktop-nav"
          onPointerLeave={() => setDesktopPill(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setDesktopPill(null);
          }}
        >
          <span className="nav-glass-pill" style={desktopPillStyle} aria-hidden="true" />
          <NavLink to="/" end className={navClassName} {...desktopPillHandlers}>Home</NavLink>
          <Link to="/reservation" {...desktopPillHandlers}>Experience</Link>
          <div className="menu-nav-item">
            <NavLink to="/menu" className={navClassName} {...desktopPillHandlers}>
              Menu <ChevronDown size={12} aria-hidden="true" />
            </NavLink>
            <div className="menu-course-dropdown">
              {menuCategories.map((category) => (
                <Link
                  key={category.id}
                  to={`/menu#${category.id}`}
                  onClick={() => setDesktopPill(null)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <NavLink to="/reviews" className={navClassName} {...desktopPillHandlers}>Reviews</NavLink>
          <NavLink to="/branches" className={navClassName} {...desktopPillHandlers}>Branches</NavLink>
          {reservation && <NavLink to="/my-reservation" className={navClassName} {...desktopPillHandlers}>My Reservation</NavLink>}
          <NavLink to="/reservations" className={navClassName} {...desktopPillHandlers}>Reservations</NavLink>
          <NavLink to="/contact" className={navClassName} {...desktopPillHandlers}>Contact</NavLink>
          <button
            className="preorder-nav-link"
            onClick={() => { if (count > 0) open(); }}
            aria-disabled={count === 0}
            {...desktopPillHandlers}
          >
            PRE-ORDER FOOD ITEMS{count > 0 && <span className="preorder-nav-count">{count}</span>}
          </button>
          <Link className="nav-reserve" to="/reservation">
            Reserve a table <ArrowUpRight size={15} />
          </Link>
        </nav>

        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <Menu size={23} />
        </button>
      </div>

      <div
        className={`mobile-nav${menuOpen ? ' mobile-open' : ''}`}
        onPointerLeave={() => setMobilePill(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMobilePill(null);
        }}
      >
        <span className="nav-glass-pill" style={mobilePillStyle} aria-hidden="true" />
        <button className="mobile-close" onClick={closeMenu} aria-label="Close menu">
          <X size={23} />
        </button>
        <NavLink to="/" end className={navClassName} onClick={closeMenu} {...mobilePillHandlers}>Home</NavLink>
        <Link to="/reservation" onClick={closeMenu} {...mobilePillHandlers}>Experience</Link>
        <NavLink to="/menu" className={navClassName} onClick={closeMenu} {...mobilePillHandlers}>Menu</NavLink>
        <NavLink to="/reviews" className={navClassName} onClick={closeMenu} {...mobilePillHandlers}>Reviews</NavLink>
        <NavLink to="/branches" className={navClassName} onClick={closeMenu} {...mobilePillHandlers}>Branches</NavLink>
        {reservation && <NavLink to="/my-reservation" className={navClassName} onClick={closeMenu} {...mobilePillHandlers}>My Reservation</NavLink>}
        <NavLink to="/reservations" className={navClassName} onClick={closeMenu} {...mobilePillHandlers}>Reservations</NavLink>
        <NavLink to="/contact" className={navClassName} onClick={closeMenu} {...mobilePillHandlers}>Contact</NavLink>
        <button
          className="mobile-preorder-link"
          onClick={() => { if (count > 0) open(); closeMenu(); }}
          aria-disabled={count === 0}
          {...mobilePillHandlers}
        >
          PRE-ORDER FOOD ITEMS{count > 0 && <span className="preorder-nav-count">{count}</span>}
        </button>
        <Link className="nav-reserve mobile-reserve-link" to="/reservation" onClick={closeMenu}>
          Reserve a table <ArrowUpRight size={15} />
        </Link>
      </div>
    </header>
  );
}

export default SiteHeader;
