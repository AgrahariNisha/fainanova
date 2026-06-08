import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import fainaLogo from "../assets/faina-transparent.png";
import novaLogo from "../assets/nf1.png";
import {
  Home,
  Users,
  Package,
  Building2,
  Award,
  Globe,
  Sprout,
  Film,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

const leftNav = [
  { label: "Home", icon: Home, path: "/" },
  { label: "About Us", icon: Users, path: "/about", spaced: true },
];

const rightNav = [
  { label: "Growing Excellence", icon: Sprout, path: "/cultivation" },
  { label: "Infrastructure", icon: Building2, path: "/infrastructure" },
  { label: "Global Markets", icon: Globe, path: "/markets" },
  { label: "Certificate", icon: Award, path: "/certifications" },
  { label: "Media", icon: Film, path: "/media" },
];

const productLinks = [
  { label: "Export", path: "/products/export" },
  { label: "Import", path: "/products/import" },
];

const mobileNav = [
  ...leftNav,
  ...rightNav.filter((item) => item.label !== "Media"),
  { label: "Media", icon: Film, path: "/media" },
];

function NavItem({ item, isActive, onNavigate }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.path}
      onClick={onNavigate}
      className={`nav-item${item.spaced ? " nav-item--spaced" : ""} ${isActive ? " nav-item--active" : ""}`}
    >
      <Icon className="nav-item__icon" strokeWidth={1.75} />
      <span className="nav-item__label">{item.label}</span>
    </Link>
  );
}

function ProductsNavDropdown({ isActive, onNavigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={ref}
      className={`nav-item-dropdown${open ? " nav-item-dropdown--open" : ""}${isActive ? " nav-item-dropdown--active" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="nav-item nav-item--dropdown-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        <Package className="nav-item__icon" strokeWidth={1.75} />
        <span className="nav-item__label">
          Products
          <ChevronDown className="nav-item__chevron" size={14} />
        </span>
      </button>
      <div className="nav-item-dropdown__menu" role="menu">
        {productLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            role="menuitem"
            className="nav-item-dropdown__link"
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function getScrollTop() {
  return window.scrollY || document.documentElement.scrollTop || 0;
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMobileOpen, setProductsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const closeMobile = () => {
    setMobileOpen(false);
    setProductsMobileOpen(false);
  };

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      setIsScrolled(getScrollTop() > 48);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (path) => (path === "/" ? pathname === "/" : pathname.startsWith(path));
  const productsActive = pathname.startsWith("/products");

  return (
    <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
      <div className="site-header__inner">
        <div className="site-header__bar">
          <Link to="/" className="site-header__logo-slot site-header__logo-slot--left" onClick={closeMobile}>
            <img
              src={fainaLogo}
              alt="Faina Universal Co."
              className="site-header__logo site-header__logo--faina"
            />
          </Link>

          <div className="site-header__nav-mid">
            <nav className="site-header__nav-cluster" aria-label="Primary">
              {leftNav.map((item) => (
                <NavItem
                  key={item.label}
                  item={item}
                  isActive={isActive(item.path)}
                  onNavigate={closeMobile}
                />
              ))}
              <ProductsNavDropdown isActive={productsActive} onNavigate={closeMobile} />
              {rightNav.map((item) => (
                <NavItem
                  key={item.label}
                  item={item}
                  isActive={isActive(item.path)}
                  onNavigate={closeMobile}
                />
              ))}
            </nav>

            <Link to="/request-quote" className="site-header__cta">
              Request a Quote
              <ArrowRight size={18} strokeWidth={2.25} />
            </Link>
          </div>

          <div className="site-header__bar-end">
            <Link to="/" className="site-header__logo-slot site-header__logo-slot--right" onClick={closeMobile}>
              <img src={novaLogo} alt="Nova Fresh" className="site-header__logo site-header__logo--nova" />
            </Link>

            <button
              type="button"
              className="site-header__menu-btn"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`site-header__mobile${mobileOpen ? " site-header__mobile--open" : ""}`}>
          <nav className="site-header__mobile-nav">
            {mobileNav.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`site-header__mobile-link ${isActive(item.path) ? "site-header__mobile-link--active" : ""}`}
                onClick={closeMobile}
              >
                {item.label}
              </Link>
            ))}
            <div className="site-header__mobile-products">
              <button
                type="button"
                className={`site-header__mobile-link site-header__mobile-products-btn${productsMobileOpen ? " site-header__mobile-link--active" : ""}`}
                onClick={() => setProductsMobileOpen((o) => !o)}
              >
                Products
                <ChevronDown size={16} className={productsMobileOpen ? "site-header__chevron--open" : ""} />
              </button>
              {productsMobileOpen && (
                <div className="site-header__mobile-submenu">
                  {productLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="site-header__mobile-sublink"
                      onClick={closeMobile}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/request-quote" className="site-header__cta site-header__cta--mobile" onClick={closeMobile}>
              Request a Quote
              <ArrowRight size={18} />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
