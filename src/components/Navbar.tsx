import { useState, useEffect } from "react";
import { Cpu, Languages, Sun, Moon, Menu, X, ArrowRight } from "lucide-react";
import { translations, Language } from "../i18n";

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  isDarkMode: boolean;
  onThemeToggle: () => void;
}

export default function Navbar({
  currentLang,
  onLanguageChange,
  isDarkMode,
  onThemeToggle,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = translations[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.services, href: "#expertises" },
    { label: t.nav.stats, href: "#impact" },
    { label: t.nav.cases, href: "#projets" },
    { label: t.nav.simulator, href: "#roi" },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? isDarkMode
            ? "glass-panel-dark py-3 shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
            : "glass-panel-light py-3 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          id="nav-logo"
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-md">
            <Cpu className="w-5 h-5 text-white transition-transform duration-500 group-hover:rotate-180" />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="font-heading font-semibold text-xl tracking-wide text-neutral-900 dark:text-white">
            raniTRA
          </span>
        </a>

        {/* Desktop Menu */}
        <div id="desktop-menu" className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  id={`nav-link-${index}`}
                  href={item.href}
                  className="font-sans text-sm font-medium text-neutral-700 hover:text-indigo-600 dark:text-gray-200 dark:hover:text-indigo-400 transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800" />

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Dark & Light Theme Toggle */}
            <button
              id="theme-toggle"
              onClick={onThemeToggle}
              className={`p-2 rounded-lg transition-all border ${
                isDarkMode
                  ? "border-white/10 hover:bg-white/5 text-amber-400"
                  : "border-black/5 hover:bg-neutral-100 text-neutral-600"
              }`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* CTA in Nav */}
            <a
              id="nav-cta"
              href="#contact"
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-xs font-semibold px-4.5 py-2.5 rounded-xl transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <span>{t.nav.contact}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Mobile Hamburger Trigger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            id="mobile-theme-toggle"
            onClick={onThemeToggle}
            className={`p-2 rounded-lg border ${
              isDarkMode ? "border-white/10 text-amber-400" : "border-black/5 text-neutral-600"
            }`}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            id="mobile-menu-trigger"
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg border ${
              isDarkMode
                ? "border-white/10 text-white hover:bg-white/5"
                : "border-black/5 text-neutral-900 hover:bg-neutral-100"
            }`}
            aria-label="Open Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`fixed top-[65px] left-0 w-full transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div
          className={`mx-4 p-6 rounded-2xl border shadow-xl ${
            isDarkMode ? "glass-panel-dark" : "glass-panel-light"
          }`}
        >
          <ul className="flex flex-col gap-4">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  id={`mobile-nav-link-${index}`}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block font-sans text-base font-semibold py-1.5 text-neutral-900 dark:text-gray-100 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-3 border-t border-neutral-200 dark:border-neutral-800">
              <a
                id="mobile-nav-cta"
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-sans font-semibold py-3 rounded-xl shadow-md w-full"
              >
                <span>{t.nav.contact}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
