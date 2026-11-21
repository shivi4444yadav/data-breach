import React, { useState } from 'react';
import { Mail, Search, ShieldCheck, AlertTriangle, ArrowRight, Lock, CheckCircle2, Radar, Sparkles, Key, EyeOff } from 'lucide-react';

export function HeroSection({ onSearch, isSearching, onQuickDemo }) {
  const [emailInput, setEmailInput] = useState('');
  const [validationError, setValidationError] = useState('');

  const validateInput = (val) => {
    if (!val || !val.trim()) {
      return 'Please enter your Gmail address.';
    }
    const clean = val.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(clean)) {
      return 'Please enter a valid email format (e.g., example@gmail.com).';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateInput(emailInput);
    if (error) {
      setValidationError(error);
      return;
    }
    setValidationError('');
    onSearch(emailInput.trim());
  };

  const handleDemoClick = (demoEmail) => {
    setEmailInput(demoEmail);
    setValidationError('');
    onQuickDemo(demoEmail);
  };

  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Background Cyber Glowing Orbs & Mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-sky-500/15 via-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Threat Intelligence Header Badge */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-sky-500/40 text-sky-400 text-xs font-mono mb-8 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
          </span>
          <span className="tracking-wide uppercase font-semibold">
            CYBERSECURITY INTELLIGENCE • 14.8B+ BREACHED RECORDS TRACKED
          </span>
        </div>

        {/* Main Heading requested by user: "Is Your Gmail Account Safe?" */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display mb-6">
          Is Your Gmail <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400">
            Account Safe?
          </span>
        </h1>

        {/* Subtitle requested by user: "Check whether your email address has appeared in known data breaches. Stay informed. Stay protected." */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed mb-10">
          Check whether your email address has appeared in known data breaches. Stay informed. Stay protected.
        </p>

        {/* Gmail Search Input Form */}
        <div className="max-w-2xl mx-auto mb-6">
          <form onSubmit={handleSubmit} className="relative group">
            <div className="relative rounded-2xl p-2 sm:p-2.5 flex flex-col sm:flex-row items-center gap-2 bg-slate-900/80 backdrop-blur-xl border border-sky-500/30 group-hover:border-sky-400 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.25)] transition-all duration-300">
              
              {/* Mail Icon & Input */}
              <div className="relative flex-1 w-full flex items-center pl-3">
                <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter your Gmail address (example: example@gmail.com)"
                  className="w-full bg-transparent px-3 py-3 text-white placeholder-slate-400 focus:outline-none text-base font-mono selection:bg-sky-500/30"
                  disabled={isSearching}
                  autoComplete="email"
                  aria-label="Gmail Address"
                />
              </div>

              {/* Action Button: "Check Data Breach" */}
              <button
                type="submit"
                disabled={isSearching}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-400 hover:from-sky-300 hover:to-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-200 flex items-center justify-center space-x-2 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-95 group font-display tracking-tight text-sm uppercase font-bold"
              >
                {isSearching ? (
                  <>
                    <Radar className="w-5 h-5 animate-spin text-slate-950" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <>
                    <span>Check Data Breach</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

            </div>

            {/* Validation Error Message */}
            {validationError && (
              <div className="mt-2 text-left text-xs text-rose-400 flex items-center space-x-1.5 pl-3 animate-in fade-in duration-200">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}
          </form>
        </div>

        {/* Privacy Assurance Message requested by user */}
        <div className="max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs text-slate-400 mb-8 pt-2">
          <div className="flex items-center space-x-2 text-slate-300">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>Never asks for passwords or OTPs</span>
          </div>
          <div className="hidden sm:block text-slate-700">•</div>
          <div className="flex items-center space-x-2 text-slate-300">
            <EyeOff className="w-4 h-4 text-sky-400" />
            <span>Zero email storage & zero logging</span>
          </div>
          <div className="hidden sm:block text-slate-700">•</div>
          <div className="flex items-center space-x-2 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>256-bit encrypted query</span>
          </div>
        </div>

        {/* Quick Demo Pre-set Test Profiles */}
        <div className="pt-2 border-t border-slate-800/60 max-w-2xl mx-auto">
          <div className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mb-3">
            Quick Security Test Scenarios
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => handleDemoClick('example@gmail.com')}
              className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700 hover:border-sky-500/50 transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>example@gmail.com (3 Breaches)</span>
            </button>
            <button
              onClick={() => handleDemoClick('safe-test@gmail.com')}
              className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700 hover:border-emerald-500/50 transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>safe-test@gmail.com (Safe Result)</span>
            </button>
            <button
              onClick={() => handleDemoClick('critical-test@gmail.com')}
              className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700 hover:border-rose-500/50 transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>critical-test@gmail.com (Critical Risk)</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
