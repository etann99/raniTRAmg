import { useState, FormEvent } from "react";
import { Send, MapPin, Mail, Clock, CheckCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { translations, Language } from "../i18n";

interface ContactFormProps {
  currentLang: Language;
  isDarkMode: boolean;
}

export default function ContactForm({ currentLang, isDarkMode }: ContactFormProps) {
  const t = translations[currentLang];

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(t.contact.projectTypes[0] || "");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const validate = () => {
    const tempErrors: { name?: string; email?: string } = {};
    if (!name.trim()) {
      tempErrors.name = "Ilaina ny anarana.";
    }
    if (!email.trim()) {
      tempErrors.email = "Ilaina ny e-mail.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Tsy mety ny endrika e-mail.";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");

    // Simulate safe API submission to back-end proxy
    setTimeout(() => {
      setStatus("success");
      // Clear form on successful dispatch
      setName("");
      setEmail("");
      setMessage("");
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background soft blurs */}
      <div className="absolute bottom-1/4 right-[10%] w-[380px] h-[380px] bg-cyan-500/10 dark:bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Side (4 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="block font-sans text-xs font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest mb-3">
                MIFANDRAISA AMINAY
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-tight">
                {t.contact.title}
              </h2>
              <p className="mt-4 font-sans text-base text-neutral-600 dark:text-gray-300 leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>

            {/* Structured Info Blocks */}
            <div className="space-y-5">
              {/* HQ Paris */}
              <div
                className={`p-5 rounded-2xl border flex gap-4 ${
                  isDarkMode ? "glass-card-dark" : "glass-card-light"
                }`}
              >
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-heading font-semibold text-sm text-neutral-800 dark:text-neutral-100">
                    {t.contact.infoTitle}
                  </span>
                  <span className="block font-sans text-xs text-neutral-500 dark:text-gray-300 mt-1">
                    {t.contact.address}
                  </span>
                </div>
              </div>

              {/* Direct Mail */}
              <div
                className={`p-5 rounded-2xl border flex gap-4 ${
                  isDarkMode ? "glass-card-dark" : "glass-card-light"
                }`}
              >
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-heading font-semibold text-sm text-neutral-800 dark:text-neutral-100">
                    E-mail
                  </span>
                  <a
                    href="mailto:hi@ranitra.ai"
                    className="block font-sans text-xs text-neutral-500 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 mt-1 cursor-pointer"
                  >
                    hi@ranitra.ai
                  </a>
                </div>
              </div>

              {/* Response SLA */}
              <div
                className={`p-5 rounded-2xl border flex gap-4 ${
                  isDarkMode ? "glass-card-dark" : "glass-card-light"
                }`}
              >
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-heading font-semibold text-sm text-neutral-800 dark:text-neutral-100">
                    SLA Réponse
                  </span>
                  <span className="block font-sans text-xs text-neutral-500 dark:text-gray-300 mt-1">
                    Valiny ao anatin'ny 24 ora.
                  </span>
                </div>
              </div>
            </div>

            {/* Sovereignty Compliance badge */}
            <div className="flex items-center gap-2 p-3.5 rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 text-[11px] text-neutral-500 dark:text-gray-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                Voasivana sy voaaro tsara ny angon-drakitrao araka ny lalàna manan-kery.
              </span>
            </div>
          </div>

          {/* Form Side (7 cols) */}
          <div className="lg:col-span-7">
            <div
              className={`p-8 sm:p-10 rounded-3xl border ${
                isDarkMode ? "glass-panel-dark" : "glass-panel-light"
              }`}
            >
              {status === "success" ? (
                /* Success view state */
                <div id="contact-success-view" className="text-center py-12 space-y-6">
                  <div className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading font-semibold text-2xl text-neutral-900 dark:text-white">
                      {t.contact.successTitle}
                    </h3>
                    <p className="font-sans text-sm text-neutral-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
                      {t.contact.successDesc}
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus("idle")}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors text-neutral-700 dark:text-neutral-300 pointer-events-auto cursor-pointer"
                  >
                    <span>Hiverina amin'ny taratasy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                /* Form fields */
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name-input" className="block text-xs font-semibold text-neutral-700 dark:text-gray-200 uppercase tracking-wider">
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Jean Dupont"
                      disabled={status === "sending"}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/5 border text-sm font-sans placeholder-neutral-400 focus:outline-none transition-all ${
                        errors.name
                          ? "border-red-500 focus:ring-1 focus:ring-red-500"
                          : isDarkMode
                          ? "border-white/10 focus:border-cyan-500 text-white"
                          : "border-black/5 focus:border-cyan-500 text-neutral-900"
                      }`}
                    />
                    {errors.name && (
                      <span className="text-xs text-red-500 font-medium block">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email-input" className="block text-xs font-semibold text-neutral-700 dark:text-gray-200 uppercase tracking-wider">
                      {t.contact.emailLabel} *
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="jean@entreprise.com"
                      disabled={status === "sending"}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/5 border text-sm font-sans placeholder-neutral-400 focus:outline-none transition-all ${
                        errors.email
                          ? "border-red-500 focus:ring-1 focus:ring-red-500"
                          : isDarkMode
                          ? "border-white/10 focus:border-cyan-500 text-white"
                          : "border-black/5 focus:border-cyan-500 text-neutral-900"
                      }`}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-500 font-medium block">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Project Type Selector */}
                  <div className="space-y-2">
                    <label htmlFor="project-select" className="block text-xs font-semibold text-neutral-700 dark:text-gray-200 uppercase tracking-wider">
                      {t.contact.projectTypeLabel}
                    </label>
                    <select
                      id="project-select"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      disabled={status === "sending"}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/5 border text-sm font-sans focus:outline-none transition-all ${
                        isDarkMode
                          ? "border-white/10 focus:border-cyan-500 text-white bg-slate-900"
                          : "border-black/5 focus:border-cyan-500 text-neutral-900 bg-white"
                      }`}
                    >
                      {t.contact.projectTypes.map((type, index) => (
                        <option key={index} value={type} className="text-neutral-800 dark:text-white bg-white dark:bg-slate-900">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message Detail Input */}
                  <div className="space-y-2">
                    <label htmlFor="message-input" className="block text-xs font-semibold text-neutral-700 dark:text-gray-200 uppercase tracking-wider">
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="message-input"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Soraty eto ny antsipiriany momba ny tetikasa tianao hotanterahina..."
                      disabled={status === "sending"}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/5 border text-sm font-sans placeholder-neutral-400 focus:outline-none transition-all ${
                        isDarkMode
                          ? "border-white/10 focus:border-cyan-500 text-white"
                          : "border-black/5 focus:border-cyan-500 text-neutral-900"
                      }`}
                    />
                  </div>

                  {/* Submit Trigger */}
                  <button
                    id="submit-form"
                    type="submit"
                    disabled={status === "sending"}
                    className="flex items-center justify-center gap-2 w-full py-4 px-6 rounded-xl font-sans text-sm font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/10 hover:opacity-95 transform hover:-translate-y-0.5 transition-all text-center cursor-pointer disabled:opacity-75 disabled:-translate-y-0 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <span>{t.contact.sending}</span>
                    ) : (
                      <>
                        <span>{t.contact.sendBtn}</span>
                        <Send className="w-4 h-4 ml-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
