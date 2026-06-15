import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Bot,
  Zap,
  LineChart,
  Layers,
  Cpu,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Quote,
  Check,
} from "lucide-react";

import Navbar from "./components/Navbar";
import RoiSimulator from "./components/RoiSimulator";
import ContactForm from "./components/ContactForm";
import { translations, Language } from "./i18n";

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>("mg");
  const isDarkMode = true;
  const [activeCaseIndex, setActiveCaseIndex] = useState<number | null>(null);

  // Force dark mode permanently
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const toggleTheme = () => {};

  const t = translations[currentLang];

  // Helper to resolve custom icons for each expertise
  const getServiceIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Bot className="w-6 h-6 text-cyan-500" />;
      case 1:
        return <Zap className="w-6 h-6 text-amber-500" />;
      case 2:
        return <LineChart className="w-6 h-6 text-indigo-500" />;
      case 3:
        return <Layers className="w-6 h-6 text-rose-500" />;
      case 4:
        return <Cpu className="w-6 h-6 text-emerald-500" />;
      case 5:
        return <TrendingUp className="w-6 h-6 text-purple-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-cyan-500" />;
    }
  };

  return (
    <div
      id="app-root"
      className={`min-h-screen relative font-sans transition-colors duration-300 ${
        isDarkMode ? "bg-[#050505] text-white" : "bg-[#eef0f8] text-neutral-900"
      }`}
    >
      {/* Background Graphic Accents */}
      <div id="noise-layer" className="absolute inset-0 noise-bg z-[1] pointer-events-none" />
      
      {/* Glowing Light Spheres (Ambient gradients) */}
      <div id="ambient-blobs" className="absolute top-0 inset-x-0 h-[1000px] overflow-hidden pointer-events-none z-[1]">
        <div className="absolute top-[-200px] left-[15%] w-[600px] h-[600px] rounded-full bg-cyan-500/5 dark:bg-cyan-500/10 blur-[130px] animate-glow-slow" />
        <div className="absolute top-[100px] right-[10%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 dark:bg-indigo-500/10 blur-[130px] animate-glow-delayed" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <Navbar
          currentLang={currentLang}
          onLanguageChange={setCurrentLang}
          isDarkMode={isDarkMode}
          onThemeToggle={toggleTheme}
        />

        {/* Hero Section */}
        <header id="hero" className="relative pt-36 md:pt-48 pb-24 md:pb-32 overflow-hidden flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-4xl">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2.5 px-3 py-1 bg-white/5 border border-black/10 dark:border-white/10 rounded-full w-fit mb-6"
              >
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300 font-mono">{t.hero.badge}</span>
              </motion.div>

              {/* Headline Title & Tagline combination */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-heading text-5xl sm:text-7xl font-light tracking-tight leading-[1.1] text-neutral-900 dark:text-white"
              >
                Ilay fanilom-pisainana{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 font-medium">
                  hampandroso hatrany hatrany.
                </span>
              </motion.h1>

              {/* Narrative description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-6 text-xl text-neutral-600 dark:text-gray-200 max-w-2xl font-light leading-relaxed"
              >
                {t.hero.description}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-10 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
              >
                <a
                  id="hero-cta-primary"
                  href="#contact"
                  className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium flex items-center justify-center gap-3 transition-colors hover:shadow-[0_10px_30px_rgba(79,70,229,0.35)] transform hover:-translate-y-0.5 text-center"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-5 h-5" />
                </a>

                <a
                  id="hero-cta-secondary"
                  href="#roi"
                  className={`px-8 py-4 rounded-xl font-medium flex items-center justify-center border transition-all ${
                    isDarkMode
                      ? "border-white/10 hover:border-white/20 hover:bg-white/5 text-white"
                      : "border-black/5 hover:border-black/10 hover:bg-neutral-100 text-neutral-800"
                  }`}
                >
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </motion.div>

              {/* Decent compliance check bottom-hero */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="mt-12 flex items-center gap-2 text-xs text-neutral-500 dark:text-gray-250"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>{t.hero.secureBadge}</span>
              </motion.div>
            </div>
          </div>
        </header>

        {/* Services & Expertises Section */}
        <section id="expertises" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-6">
            {/* Heading text */}
            <div className="max-w-3xl mb-16">
              <span className="block font-sans text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-3">
                NY TEKNOLOJIANAY
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {t.services.title}
              </h2>
              <p className="mt-4 font-sans text-lg text-neutral-600 dark:text-gray-200 font-light">
                {t.services.subtitle}
              </p>
            </div>

            {/* Grid of expertise Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.services.items.map((svc, index) => (
                <div
                  key={index}
                  id={`service-card-${index}`}
                  className={`p-8 rounded-3xl border flex flex-col justify-between group ${
                    isDarkMode ? "glass-card-dark" : "glass-card-light"
                  }`}
                >
                  <div>
                    {/* Icon wrapper */}
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      {getServiceIcon(index)}
                    </div>

                    <h3 className="font-heading font-semibold text-xl text-neutral-900 dark:text-white mb-3">
                      {svc.title}
                    </h3>

                    <p className="font-sans text-sm text-neutral-600 dark:text-gray-200 leading-relaxed font-light">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-neutral-100 dark:border-white/5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                    <span>SEHATRA IA</span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics & Impact Section */}
        <section id="impact" className="py-24 relative bg-slate-900/15 dark:bg-slate-950/20 border-y border-neutral-200/50 dark:border-neutral-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
              <div className="lg:col-span-7">
                <span className="block font-sans text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-3">
                  TAREHIMARIKA AZO TSAPAIN-TANANA
                </span>
                <h2 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                  {t.stats.title}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="font-sans text-neutral-600 dark:text-gray-200 leading-relaxed font-light">
                  {t.stats.subtitle}
                </p>
              </div>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.stats.items.map((stat, idx) => (
                <div
                  key={idx}
                  id={`stat-card-${idx}`}
                  className={`p-8 rounded-3xl border ${
                    isDarkMode ? "glass-card-dark" : "glass-card-light"
                  }`}
                >
                  <span className="block font-heading font-black text-4xl sm:text-5xl bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </span>
                  <span className="block font-heading font-semibold text-sm text-neutral-900 dark:text-white mb-2">
                    {stat.label}
                  </span>
                  <p className="font-sans text-xs text-neutral-500 dark:text-gray-200 leading-relaxed font-light">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section id="projets" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="block font-sans text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-widest mb-3">
                IREO TETIKASA EFA VOAVOLAVOLA
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {t.cases.title}
              </h2>
              <p className="mt-4 font-sans text-lg text-neutral-600 dark:text-gray-200 font-light">
                {t.cases.subtitle}
              </p>
            </div>

            {/* Cases list */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {t.cases.items.map((cse, idx) => {
                const isActive = activeCaseIndex === idx;

                return (
                  <div
                    key={idx}
                    id={`case-card-${idx}`}
                    className={`p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                      isActive
                        ? isDarkMode
                          ? "bg-indigo-950/40 border-indigo-500/50"
                          : "bg-indigo-50/60 border-indigo-300"
                        : isDarkMode
                        ? "glass-card-dark"
                        : "glass-card-light"
                    }`}
                  >
                    <div>
                      {/* Badge / Category */}
                      <span className="inline-block py-1 px-2.5 rounded-lg text-[10px] font-semibold tracking-wider uppercase bg-neutral-200/50 text-neutral-600 dark:bg-white/5 dark:text-neutral-300 mb-6 border border-neutral-200/10 dark:border-white/5">
                        {cse.category}
                      </span>

                      {/* Title */}
                      <h3 className="font-heading font-semibold text-2xl text-neutral-900 dark:text-white mb-3">
                        {cse.title}
                      </h3>

                      {/* Brief description */}
                      <p className="font-sans text-sm text-neutral-600 dark:text-gray-200 mb-6 leading-relaxed font-light">
                        {cse.desc}
                      </p>
                    </div>

                    <div className="space-y-4 pt-6 border-t border-neutral-100 dark:border-white/5">
                      {/* Metric spotlight */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="font-sans text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          {cse.metric}
                        </span>
                      </div>

                      {/* Mini Toggle / details button */}
                      <button
                        onClick={() => setActiveCaseIndex(isActive ? null : idx)}
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer text-left"
                      >
                        <span>{isActive ? "Hampihemotra" : "Hijery ny tsipiriany"}</span>
                        <ArrowRight className={`w-3 h-3 transition-transform duration-350 ${isActive ? "rotate-90" : ""}`} />
                      </button>

                      {/* Collapsible deeper tech specs */}
                      {isActive && (
                        <div className="p-4 rounded-xl bg-neutral-100 dark:bg-white/5 text-xs text-neutral-600 dark:text-gray-200 space-y-2 mt-4 leading-relaxed animate-none">
                          <span className="block font-semibold text-neutral-800 dark:text-white">
                            Antsipiriany ara-teknika :
                          </span>
                          <span className="block">
                            • Modely LLM manokana amin'ny fampiharana mifanaraka amin'ny orinasa.
                          </span>
                          <span className="block">
                            • Fahamalinana sy fahafaha-mamaly latsaky ny 200ms.
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ROI Simulator (Custom widget) */}
        <RoiSimulator currentLang={currentLang} isDarkMode={isDarkMode} />

        {/* Testimonials */}
        <section id="testimonials" className="py-24 relative bg-slate-900/5 dark:bg-slate-950/10">
          <div className="max-w-7xl mx-auto px-6">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="block font-sans text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-3">
                HEVITRY NY MPIARAMIOMBONANTOKA
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {t.testimonials.title}
              </h2>
              <p className="mt-4 font-sans text-lg text-neutral-600 dark:text-gray-200 font-light">
                {t.testimonials.subtitle}
              </p>
            </div>

            {/* Testimonials grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.testimonials.items.map((testi, index) => (
                <div
                  key={index}
                  id={`testimonial-card-${index}`}
                  className={`p-8 rounded-3xl border flex flex-col justify-between relative ${
                    isDarkMode ? "glass-card-dark" : "glass-card-light"
                  }`}
                >
                  <div className="absolute top-6 right-8 text-neutral-200 dark:text-neutral-800">
                    <Quote className="w-10 h-10 transform translate-x-3 -translate-y-3 shrink-0 opacity-40 dark:opacity-20" />
                  </div>

                  <div className="space-y-4">
                    <p className="font-sans text-sm text-neutral-600 dark:text-gray-100 italic leading-relaxed font-light">
                      "{testi.comment}"
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-white/5 flex items-center gap-3">
                    {/* Placeholder Avatar */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-bold font-sans text-xs text-white uppercase shadow-inner">
                      {testi.name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div>
                      <span className="block font-heading font-semibold text-sm text-neutral-900 dark:text-white">
                        {testi.name}
                      </span>
                      <span className="block font-sans text-xs text-neutral-500 dark:text-gray-300">
                        {testi.role}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact form Block */}
        <ContactForm currentLang={currentLang} isDarkMode={isDarkMode} />

        {/* Footer */}
        <footer
          id="footer"
          className={`py-12 border-t z-20 relative font-sans text-xs ${
            isDarkMode
              ? "bg-[#050505] border-white/5 text-neutral-400"
              : "bg-white border-black/5 text-neutral-600"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            
            {/* Logo / Tag */}
            <div className="flex flex-col items-center sm:items-start gap-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-500" />
                <span className="font-heading font-bold text-sm tracking-tight text-neutral-900 dark:text-white">
                   raniTRA
                </span>
              </div>
              <span className="text-[11px] font-sans text-neutral-400 dark:text-gray-300">
                {t.footer.tagline}
              </span>
            </div>

            {/* Middle Copyright */}
            <div className="text-center sm:text-left">
              <span>{t.footer.rights}</span>
            </div>

            {/* Action Terms / Legal */}
            <div className="flex items-center gap-6">
              <a
                href="#expertises"
                className="hover:text-neutral-800 dark:hover:text-white transition-colors"
              >
                {t.footer.privacy}
              </a>
              <a
                href="#contact"
                className="hover:text-neutral-800 dark:hover:text-white transition-colors"
              >
                {t.footer.cookies}
              </a>
            </div>

          </div>
        </footer>
      </div>
    </div>
  );
}
