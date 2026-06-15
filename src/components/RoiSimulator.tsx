import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { DollarSign, ShieldAlert, Clock, ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import { translations, Language } from "../i18n";

interface RoiSimulatorProps {
  currentLang: Language;
  isDarkMode: boolean;
}

export default function RoiSimulator({ currentLang, isDarkMode }: RoiSimulatorProps) {
  const t = translations[currentLang];

  // Simulator Inputs
  const [employees, setEmployees] = useState(12);
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [aiEfficiency, setAiEfficiency] = useState(60); // 10% to 90%

  // Computed Outputs
  const [monthlyHoursSaved, setMonthlyHoursSaved] = useState(0);
  const [yearlySavings, setYearlySavings] = useState(0);
  const [productivityMultiplier, setProductivityMultiplier] = useState(1.5);
  const [isCalculated, setIsCalculated] = useState(false);

  // Trigger ROI Calculation
  const calculateRoi = () => {
    // 35 currency units hourly cost
    const hourlyRate = 35; 
    const weeklyHoursSaved = employees * hoursPerWeek * (aiEfficiency / 100);
    const monthlySaved = Math.round(weeklyHoursSaved * 4.33);
    const yearlyNet = Math.round(monthlySaved * hourlyRate * 12);
    
    // Multiplier estimation
    const multiplier = 1 + (aiEfficiency / 100) * 1.5;

    setMonthlyHoursSaved(monthlySaved);
    setYearlySavings(yearlyNet);
    setProductivityMultiplier(Number(multiplier.toFixed(1)));
    setIsCalculated(true);
  };

  // Run automatically on first frame or slider update for instantaneous fluid feel
  useEffect(() => {
    calculateRoi();
  }, [employees, hoursPerWeek, aiEfficiency]);

  // Quick preset selector handler
  const applyPreset = (teamSize: number, hours: number, efficiency: number) => {
    setEmployees(teamSize);
    setHoursPerWeek(hours);
    setAiEfficiency(efficiency);
  };

  return (
    <section id="roi" className="py-24 relative overflow-hidden">
      {/* Background radial soft light blobs specifically placed */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-cyan-500/10 dark:bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 mb-4"
          >
            <Sparkles className="w-3 h-3" />
            <span>Fitaovana fikajiana</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white"
          >
            {t.simulator.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 font-sans text-lg text-neutral-600 dark:text-gray-300"
          >
            {t.simulator.subtitle}
          </motion.p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: sliders */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-between">
            <div
              id="simulator-inputs"
              className={`p-8 rounded-3xl border flex-grow flex flex-col justify-between gap-8 h-full ${
                isDarkMode ? "glass-panel-dark" : "glass-panel-light"
              }`}
            >
              {/* Presets Row */}
              <div>
                <span className="block font-sans text-xs font-semibold text-neutral-500 dark:text-gray-400 uppercase tracking-widest mb-3">
                  Safidy haingana
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    onClick={() => applyPreset(5, 12, 50)}
                    className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      employees === 5 && hoursPerWeek === 12 && aiEfficiency === 50
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/20"
                        : isDarkMode
                        ? "border-white/10 hover:border-white/20 hover:bg-white/5 text-neutral-300"
                        : "border-black/5 hover:border-black/10 hover:bg-neutral-100 text-neutral-700"
                    }`}
                  >
                    Ekipa kelikely (mpiasa 5)
                  </button>
                  <button
                    onClick={() => applyPreset(25, 15, 65)}
                    className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      employees === 25 && hoursPerWeek === 15 && aiEfficiency === 65
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/20"
                        : isDarkMode
                        ? "border-white/10 hover:border-white/20 hover:bg-white/5 text-neutral-300"
                        : "border-black/5 hover:border-black/10 hover:bg-neutral-100 text-neutral-700"
                    }`}
                  >
                    Orinasa salantsalany (mpiasa 25)
                  </button>
                  <button
                    onClick={() => applyPreset(80, 20, 80)}
                    className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      employees === 80 && hoursPerWeek === 20 && aiEfficiency === 80
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/20"
                        : isDarkMode
                        ? "border-white/10 hover:border-white/20 hover:bg-white/5 text-neutral-300"
                        : "border-black/5 hover:border-black/10 hover:bg-neutral-100 text-neutral-700"
                    }`}
                  >
                    Sampan-draharaha lehibe (mpiasa 80)
                  </button>
                </div>
              </div>

              {/* Slider 1: Employees */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="employees-range" className="font-heading font-medium text-neutral-800 dark:text-neutral-200">
                    {t.simulator.workforceLabel}
                  </label>
                  <span className="font-mono font-medium px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm">
                    {employees}
                  </span>
                </div>
                <input
                  id="employees-range"
                  type="range"
                  min="2"
                  max="100"
                  step="1"
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="w-full h-1.5 focus:outline-none accent-indigo-600 bg-neutral-200 dark:bg-neutral-800 rounded-lg cursor-pointer transition-colors"
                />
                <div className="flex justify-between text-xs text-neutral-500 dark:text-gray-300 font-mono">
                  <span>2</span>
                  <span>50</span>
                  <span>100</span>
                </div>
              </div>

              {/* Slider 2: Hours per week */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="hours-range" className="font-heading font-medium text-neutral-800 dark:text-neutral-200">
                    {t.simulator.hoursLabel}
                  </label>
                  <span className="font-mono font-medium px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm">
                    {hoursPerWeek}h
                  </span>
                </div>
                <input
                  id="hours-range"
                  type="range"
                  min="2"
                  max="40"
                  step="1"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full h-1.5 focus:outline-none accent-indigo-600 bg-neutral-200 dark:bg-neutral-800 rounded-lg cursor-pointer transition-colors"
                />
                <div className="flex justify-between text-xs text-neutral-500 dark:text-gray-300 font-mono">
                  <span>2h</span>
                  <span>20h</span>
                  <span>40h</span>
                </div>
              </div>

              {/* Slider 3: AI automation rate */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="efficiency-range" className="font-heading font-medium text-neutral-800 dark:text-neutral-200">
                    {t.simulator.aiAdvantageLabel}
                  </label>
                  <span className="font-mono font-medium px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm">
                    {aiEfficiency}%
                  </span>
                </div>
                <input
                  id="efficiency-range"
                  type="range"
                  min="10"
                  max="90"
                  step="5"
                  value={aiEfficiency}
                  onChange={(e) => setAiEfficiency(Number(e.target.value))}
                  className="w-full h-1.5 focus:outline-none accent-indigo-600 bg-neutral-200 dark:bg-neutral-800 rounded-lg cursor-pointer transition-colors"
                />
                <div className="flex justify-between text-xs text-neutral-600 dark:text-gray-250 font-mono">
                  <span>10% (Fanampiana tsotra)</span>
                  <span>50%</span>
                  <span>90% (Fahaleovantena feno)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: results (animated display card) */}
          <div className="col-span-1 lg:col-span-5 flex">
            <div
              id="simulator-results"
              className={`p-8 rounded-3xl w-full flex flex-col justify-between border relative overflow-hidden ${
                isDarkMode
                  ? "glass-panel-dark shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]"
                  : "bg-white/70 border-black/5 shadow-[0_24px_50px_-15px_rgba(99,102,241,0.08)]"
              }`}
            >
              {/* Highlight colored background slice */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/20 to-transparent rounded-bl-3xl pointer-events-none" />

              <div>
                <span className="font-sans text-xs font-semibold text-indigo-600 dark:text-indigo-300 uppercase tracking-widest block mb-1">
                  {t.simulator.resultsHeader}
                </span>
                <span className="h-0.5 w-12 bg-indigo-500 block mb-6" />

                {/* Yearly Monetary Savings */}
                <div className="mb-8">
                  <span className="text-sm text-neutral-600 dark:text-gray-300 block mb-2">
                    {t.simulator.yearlySavings}
                  </span>
                  <div className="flex items-baseline gap-1.5 font-heading">
                    <span className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white transition-all bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                      {yearlySavings.toLocaleString()}
                    </span>
                    <span className="text-lg font-medium text-neutral-500 dark:text-gray-300 ml-1">
                      Ar
                    </span>
                  </div>
                </div>

                {/* Sub Stats Row */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-neutral-100 dark:border-white/5">
                  <div>
                    <div className="flex items-center gap-1 text-xs text-neutral-500 dark:text-gray-200 mb-1">
                      <Clock className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{t.simulator.monthlySavings}</span>
                    </div>
                    <span className="block font-heading font-semibold text-lg text-neutral-800 dark:text-white">
                      {monthlyHoursSaved}h
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 text-xs text-neutral-500 dark:text-gray-200 mb-1">
                      <TrendingUp className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                      <span>{t.simulator.roiFactor}</span>
                    </div>
                    <span className="block font-heading font-semibold text-lg text-neutral-800 dark:text-white">
                      x{productivityMultiplier}
                    </span>
                  </div>
                </div>
              </div>

              {/* Disclaimer & Action */}
              <div className="mt-8 space-y-4">
                <div className="flex gap-2 p-3.5 rounded-xl bg-orange-500/5 border border-orange-500/10 text-[11px] text-neutral-600 dark:text-gray-200 leading-relaxed">
                  <ShieldAlert className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>{t.simulator.disclaimer}</span>
                </div>

                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl font-sans text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors hover:shadow-[0_10px_20px_rgba(79,70,229,0.25)] transform hover:-translate-y-0.5 text-center"
                >
                  <span>{t.simulator.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
