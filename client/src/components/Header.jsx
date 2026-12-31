import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Smartphone,
  Tv,
  Zap,
  ShieldCheck,
  Cloud,
  Layers,
  ChevronDown,
  Menu,
  X
} from "lucide-react";
import { BrandLogo, HeaderSweep, KeyholeIcon } from "./BrandMark";
import { MenuCard } from "./MenuCard";

const productItems = [
  { label: "Android Keys", to: "/#android-keys", tag: "Phone EMI", icon: Smartphone, scene: "android" },
  { label: "iPhone Keys", to: "/#iphone-keys", tag: "Supervised MDM", icon: Smartphone, scene: "iphone" },
  { label: "Android TV Locker", to: "/#android-tv-locker", tag: "Smart TV", icon: Tv, scene: "tv", video: true },
  { label: "EV Scooter Locker", to: "/#ev-scooter-locker", tag: "2-Wheeler", icon: Zap, scene: "scooter", video: true },
  { label: "Google DLC Keys", to: "/#google-dlc-keys", tag: "OEM Lock", icon: ShieldCheck, scene: "dlc" },
  { label: "Cloud Control Panel", to: "/#cloud-platform", tag: "Live Sync", icon: Cloud, scene: "cloud" }
];

const serviceItems = [
  {
    label: "EMI Locker App Development",
    to: "/services/emi-locker-app-development",
    tag: "White-Label",
    scene: "development",
    icon: Layers
  },
  {
    label: "Android EMI App",
    to: "/services/android-emi-locker",
    tag: "Custom APK",
    scene: "android-app",
    icon: Smartphone
  },
  {
    label: "iPhone EMI App",
    to: "/services/iphone-emi-locker",
    tag: "MDM Suite",
    scene: "iphone-app",
    icon: Smartphone
  },
  {
    label: "Android TV Locker App",
    to: "/services/android-tv-locker",
    tag: "TV OS",
    scene: "tv-app",
    video: true,
    icon: Tv
  },
  {
    label: "EV Scooter Locker App",
    to: "/services/ev-scooter-locker",
    tag: "IoT & GPS",
    scene: "gps",
    icon: Zap
  }
];

export function Header({ onOpenContact }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const headerRef = useRef(null);
  const menuButton = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    function handleKey(event) {
      if (event.key !== "Escape") return;
      if (mobileOpen) menuButton.current?.focus();
      setMobileOpen(false);
      setOpenMenu(null);
    }
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    function closeOnDesktop(event) {
      if (event.matches) setMobileOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [mobileOpen]);

  const handleNavClick = (to) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView();
        }, 120);
      } else {
        document.getElementById(id)?.scrollIntoView();
      }
      return;
    }
    navigate(to);
  };

  const scrollToFaq = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    document.getElementById("faq")?.scrollIntoView();
  };

  const activeItems = openMenu === "products" ? productItems : openMenu === "service" ? serviceItems : [];

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 h-16 transition-all duration-300 ${
        scrolled ? "sm:h-[74px]" : "sm:h-[86px]"
      }`}
    >
      <div
        className={`relative z-20 flex h-full items-stretch justify-between bg-[#eef2ff]/95 backdrop-blur-md border-b border-indigo-200/80 transition-shadow ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        {/* Scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-royal via-sky-400 to-amber-warm transition-[width] duration-150 ease-out z-30"
          style={{ width: `${scrollProgress}%` }}
        />
        {/* Left white angled logo plate */}
        <Link
          to="/"
          aria-label="FinShield home"
          className="relative flex items-center bg-white pr-2 sm:pr-4 pl-[clamp(12px,3.5vw,64px)] shrink-0"
        >
          <span className="sm:hidden">
            <BrandLogo darkText compact />
          </span>
          <span className="hidden sm:inline-flex">
            <BrandLogo darkText compact={scrolled} />
          </span>
          <HeaderSweep className="pointer-events-none absolute top-0 left-[calc(100%-1px)] h-full w-7 sm:w-16 md:w-20" />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main"
          className="hidden lg:flex items-center gap-4 xl:gap-7 pr-5 xl:pr-[clamp(16px,4vw,64px)] pl-14 xl:pl-20 text-[15px] xl:text-[16px] font-bold text-navy whitespace-nowrap"
        >
          <button
            type="button"
            aria-expanded={openMenu === "products"}
            aria-controls="desktop-menu"
            onClick={() => setOpenMenu(openMenu === "products" ? null : "products")}
            className={`inline-flex items-center gap-1.5 py-2 transition-colors hover:text-royal ${
              openMenu === "products" ? "text-royal" : ""
            }`}
          >
            <span>Products</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${openMenu === "products" ? "rotate-180" : ""}`}
            />
          </button>

          <button
            type="button"
            aria-expanded={openMenu === "service"}
            aria-controls="desktop-menu"
            onClick={() => setOpenMenu(openMenu === "service" ? null : "service")}
            className={`inline-flex items-center gap-1.5 py-2 transition-colors hover:text-royal ${
              openMenu === "service" ? "text-royal" : ""
            }`}
          >
            <span>Service</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${openMenu === "service" ? "rotate-180" : ""}`}
            />
          </button>

          <Link to="/about" className="py-2 transition-colors hover:text-royal">
            About us
          </Link>
          <button
            type="button"
            onClick={() => handleNavClick("/#android-keys")}
            className="py-2 transition-colors hover:text-royal"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("/#pricing")}
            className="py-2 transition-colors hover:text-royal"
          >
            Pricing
          </button>
          <button
            type="button"
            onClick={scrollToFaq}
            className="py-2 transition-colors hover:text-royal"
          >
            FAQ
          </button>
          <Link to="/blog" className="py-2 transition-colors hover:text-royal">
            Blog
          </Link>

          <button
            type="button"
            onClick={() => onOpenContact("Android Keys")}
            className="cta-dark inline-flex h-11 items-center gap-2 rounded-[10px] pl-3 pr-4 text-[15px] font-bold transition active:translate-y-px"
          >
            <KeyholeIcon className="w-5 h-5" />
            <span>Contact Us</span>
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2 pr-3 sm:pr-5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact("Android Keys");
            }}
            className="cta-dark rounded-lg px-3 min-h-11 text-xs font-extrabold"
          >
            Get Keys
          </button>
          <button
            type="button"
            ref={menuButton}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="rounded-lg bg-navy p-2.5 text-white"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <div
        id="desktop-menu"
        inert={!openMenu}
        className={`header-drawer hidden lg:block absolute left-0 right-0 top-full z-10 overflow-y-auto bg-white shadow-2xl border-b border-slate-200 transition-all duration-200 ${
          openMenu ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-3 invisible"
        }`}
      >
        <div
          className={`section-gut pt-6 grid gap-3.5 ${
            activeItems.length > 5 ? "grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" : "grid-cols-2 lg:grid-cols-5"
          }`}
        >
          {activeItems.map((item) => (
            <MenuCard key={item.to} item={item} onSelect={handleNavClick} />
          ))}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Mobile navigation"
          className="header-drawer lg:hidden absolute left-0 right-0 top-full z-30 bg-white border-b border-slate-200 px-4 sm:px-6 pt-5 shadow-2xl space-y-5 text-navy overflow-y-auto overscroll-contain">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-royal mb-2">Products</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {productItems.map((item) => (
                <MenuCard key={item.to} item={item} onSelect={handleNavClick} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-royal mb-2">Service</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {serviceItems.map((item) => (
                <MenuCard key={item.to} item={item} onSelect={handleNavClick} />
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-x-4 pt-2 border-t border-slate-200 text-base font-bold [&>*]:py-2.5">
            <Link to="/about">About us</Link>
            <button type="button" onClick={() => handleNavClick("/#pricing")}>
              Pricing
            </button>
            <button type="button" onClick={scrollToFaq}>
              FAQ
            </button>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact("Android Keys");
            }}
            className="cta-dark w-full h-12 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <KeyholeIcon className="w-6 h-6" />
            <span>Contact Us</span>
          </button>
        </nav>
      )}
    </header>
  );
}
