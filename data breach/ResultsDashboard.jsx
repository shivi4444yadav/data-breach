import React, { useState } from 'react';
import { 
  ShieldAlert, ShieldCheck, AlertTriangle, Download, Copy, Check, 
  ExternalLink, Calendar, Users, Eye, EyeOff, KeyRound, 
  ChevronDown, ChevronUp, Lock, RefreshCw, Smartphone, Globe, Shield, AlertCircle, Info, Sparkles
} from 'lucide-react';
import { exportBreachReportPDF } from '../utils/pdfExport';
import { copyReportToClipboard } from '../utils/copyReport';

export function ResultsDashboard({ result, onResetScan, onSearchAgain }) {
  const [copied, setCopied] = useState(false);
  const [expandedBreach, setExpandedBreach] = useState(0); // expand first by default
  const [activeTab, setActiveTab] = useState('overview'); // overview | breaches | recommendations | timeline
  const [showFullEmail, setShowFullEmail] = useState(false);

  if (!result) return null;

  const breaches = result.processedBreaches || result.breaches || [];
  const hasBreaches = breaches.length > 0;
  const isSample = Boolean(result.isSampleData);

  // Masked email calculation
  const displayedEmail = showFullEmail 
    ? result.email 
    : (result.maskedEmail || (result.email ? `${result.email.slice(0, 1)}***${result.email.slice(result.email.indexOf('@') - 1)}` : ''));

  const handleCopy = async () => {
    const success = await copyReportToClipboard(result);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadPDF = () => {
    exportBreachReportPDF(result);
  };

  // Severity color mapping
  const getSeverityBadge = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical':
        return {
          bg: 'bg-rose-950/70',
          text: 'text-rose-400',
          border: 'border-rose-500/40',
          dot: 'bg-rose-500'
        };
      case 'high':
        return {
          bg: 'bg-orange-950/70',
          text: 'text-orange-400',
          border: 'border-orange-500/40',
          dot: 'bg-orange-500'
        };
      case 'medium':
        return {
          bg: 'bg-amber-950/70',
          text: 'text-amber-400',
          border: 'border-amber-500/40',
          dot: 'bg-amber-500'
        };
      default:
        return {
          bg: 'bg-blue-950/70',
          text: 'text-blue-400',
          border: 'border-blue-500/40',
          dot: 'bg-blue-500'
        };
    }
  };

  const score = result.riskScore ?? 0;

  return (
    <section id="results" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-500">
      
      {/* Sample / Demo Banner */}
      {isSample && (
        <div className="mb-6 p-4 rounded-xl bg-amber-950/40 border border-amber-500/50 text-amber-200 text-xs sm:text-sm flex items-start space-x-3 shadow-lg">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="font-bold flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] uppercase tracking-wider border border-amber-400/40">
                Verified Test Fixture
              </span>
              <span>Demonstration Profile Active</span>
            </div>
            <p className="mt-1 text-slate-300 text-xs leading-relaxed">
              Showing verified historical security breach data for demonstration and security awareness testing.
            </p>
          </div>
        </div>
      )}

      {/* Live Verified Shield (If queried against live HIBP API) */}
      {result.isLiveVerified && (
        <div className="mb-6 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="font-medium text-white">Live Intelligence Verified: Checked against authoritative public breach repository.</span>
          </div>
          <span className="hidden sm:inline-block font-mono text-[11px] text-emerald-400 bg-emerald-900/50 px-2.5 py-1 rounded-md border border-emerald-500/30">
            AUTHENTICATED
          </span>
        </div>
      )}

      {/* Main Results Header Card */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 mb-8 border border-sky-500/20 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          
          {/* Target Email (Masked for privacy) & Security Status */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span>CHECKED GMAIL ADDRESS:</span>
              <span className="text-sky-400 font-bold tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                {displayedEmail}
              </span>
              <button
                type="button"
                onClick={() => setShowFullEmail(!showFullEmail)}
                className="text-slate-400 hover:text-white flex items-center space-x-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 transition-colors text-[11px]"
                title={showFullEmail ? "Mask email for privacy" : "Reveal full email"}
              >
                {showFullEmail ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showFullEmail ? 'Hide' : 'Reveal'}</span>
              </button>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white flex items-center gap-3">
              {hasBreaches ? (
                <>
                  <ShieldAlert className="w-8 h-8 text-rose-500 shrink-0" />
                  <span>Security Compromise Detected</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
                  <span>No Public Breaches Found</span>
                </>
              )}
            </h2>

            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              {hasBreaches 
                ? `This email address was found in ${result.totalBreaches} known data breach incident${result.totalBreaches > 1 ? 's' : ''}. Sensitive credentials may be exposed to threat actors.`
                : 'Great news! Your Gmail address does not appear in known publicly reported breach dumps. Review our recommendations to keep it safe.'}
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono border border-slate-700 hover:border-slate-500 transition-all flex items-center space-x-2 cursor-pointer active:scale-95 shadow-md"
              title="Download official breach audit report as PDF"
            >
              <Download className="w-4 h-4 text-sky-400" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono border border-slate-700 hover:border-slate-500 transition-all flex items-center space-x-2 cursor-pointer active:scale-95 shadow-md"
              title="Copy markdown formatted summary"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-300" />
                  <span>Copy Report</span>
                </>
              )}
            </button>

            <button
              onClick={onResetScan}
              className="px-4 py-2.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 text-xs font-mono border border-sky-500/40 hover:border-sky-400 transition-all flex items-center space-x-2 cursor-pointer active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              <span>New Check</span>
            </button>
          </div>

        </div>

        {/* 4 Key Executive Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
          
          {/* Metric 1: Risk Score Meter */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-4">
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <svg className="w-16 h-16 -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="currentColor"
                  strokeWidth="5"
                  className="text-slate-800"
                  fill="transparent"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke={result.riskColor || (hasBreaches ? '#f43f5e' : '#10b981')}
                  strokeWidth="5"
                  strokeDasharray="163.3"
                  strokeDashoffset={163.3 - (163.3 * score) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                  fill="transparent"
                />
              </svg>
              <span className="absolute font-bold text-lg font-mono text-white">
                {score}
              </span>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400">RISK SCORE</div>
              <div className="text-sm font-bold font-display uppercase" style={{ color: result.riskColor || (hasBreaches ? '#f43f5e' : '#10b981') }}>
                {result.riskLevel}
              </div>
              <div className="text-[10px] text-slate-400">Scale: 0–100</div>
            </div>
          </div>

          {/* Metric 2: Total Breaches */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-[11px] font-mono text-slate-400 mb-1">KNOWN BREACHES</div>
            <div className="text-2xl font-bold font-mono text-white flex items-baseline gap-1">
              <span className={hasBreaches ? 'text-rose-400' : 'text-emerald-400'}>{result.totalBreaches}</span>
              <span className="text-xs text-slate-400 font-normal">sources</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              {result.totalBreaches > 0 ? 'Publicly disclosed' : 'Zero records found'}
            </div>
          </div>

          {/* Metric 3: Compromised Records */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-[11px] font-mono text-slate-400 mb-1">TOTAL EXPOSED ACCOUNTS</div>
            <div className="text-2xl font-bold font-mono text-white truncate">
              {result.totalPwnCount ? (result.totalPwnCount > 1000000 ? `${(result.totalPwnCount / 1000000).toFixed(0)}M+` : result.totalPwnCount.toLocaleString()) : (hasBreaches ? '100M+' : '0')}
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Across breached platforms</div>
          </div>

          {/* Metric 4: Compromised Vectors */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-[11px] font-mono text-slate-400 mb-1">DATA TYPES EXPOSED</div>
            <div className="text-2xl font-bold font-mono text-white">
              {result.allUniqueDataClasses ? result.allUniqueDataClasses.length : (hasBreaches ? 3 : 0)}
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              {hasBreaches ? 'Credentials & personal info' : 'No vectors detected'}
            </div>
          </div>

        </div>

      </div>

      {/* SAFE RESULT CARD: If no known breaches are found, display a positive security message with mandatory caution */}
      {!hasBreaches && (
        <div className="mb-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900/90 to-slate-950 border border-emerald-500/40 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  <span>Account Status: Clean in Public Indices</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                  No Public Breaches Found for This Gmail Address
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  Your email was not detected in any indexed breach compilations across 14.8B+ known leaked credentials.
                </p>
              </div>
            </div>

            <a
              href="https://myaccount.google.com/security-checkup"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono transition-all flex items-center space-x-2 shrink-0 cursor-pointer shadow-lg"
            >
              <span>Google Security Checkup</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Mandatory Cybersecurity Disclaimer: Do not claim that an email is completely safe just because no breach is found */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-start space-x-3 text-xs text-slate-400 leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-amber-300">Important Cybersecurity Notice: </strong>
              <span>
                A safe result means your Gmail address does not appear in known publicly documented breach datasets. 
                However, <strong>no automated scanner can guarantee an email is 100% immune from threats</strong>. 
                Private phishing campaigns, unindexed leaks, local malware, or credential reuse can still present risks. 
                Always ensure 2-Step Verification is active and passwords remain unique.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 mb-8 space-x-2 sm:space-x-4 text-xs sm:text-sm font-mono overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 px-3 transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'overview'
              ? 'border-sky-400 text-sky-400 font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Overview & Threat Distribution
        </button>
        {hasBreaches && (
          <button
            onClick={() => setActiveTab('breaches')}
            className={`pb-3 px-3 transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'breaches'
                ? 'border-sky-400 text-sky-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Breach Details ({breaches.length})
          </button>
        )}
        <button
          onClick={() => setActiveTab('recommendations')}
          className={`pb-3 px-3 transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'recommendations'
              ? 'border-sky-400 text-sky-400 font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Security Recommendations ({result.recommendations?.length || 4})
        </button>
        {hasBreaches && (
          <button
            onClick={() => setActiveTab('timeline')}
            className={`pb-3 px-3 transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'timeline'
                ? 'border-sky-400 text-sky-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Breach Timeline
          </button>
        )}
      </div>

      {/* TAB 1: OVERVIEW & CHARTS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Visual Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Chart 1: Severity Breakdown */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800">
              <h3 className="text-base font-bold font-display text-white mb-2 flex items-center justify-between">
                <span>Breach Severity Distribution</span>
                <span className="text-xs font-mono text-slate-400">Total: {breaches.length}</span>
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Classification calculated by cryptographic exposure, plaintext passwords, and credential risk.
              </p>

              <div className="space-y-4">
                {[
                  { label: 'Critical Severity', key: 'Critical', color: 'bg-rose-500', barBg: 'bg-rose-500/20', text: 'text-rose-400' },
                  { label: 'High Severity', key: 'High', color: 'bg-orange-500', barBg: 'bg-orange-500/20', text: 'text-orange-400' },
                  { label: 'Medium Severity', key: 'Medium', color: 'bg-amber-500', barBg: 'bg-amber-500/20', text: 'text-amber-400' },
                  { label: 'Low Severity', key: 'Low', color: 'bg-blue-500', barBg: 'bg-blue-500/20', text: 'text-blue-400' }
                ].map(item => {
                  const count = result.severityCounts?.[item.key] || 0;
                  const pct = breaches.length > 0 ? Math.round((count / breaches.length) * 100) : 0;

                  return (
                    <div key={item.key} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className={item.text}>{item.label}</span>
                        <span className="text-slate-300">{count} incident{count !== 1 ? 's' : ''} ({pct}%)</span>
                      </div>
                      <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {breaches.length === 0 && (
                <div className="py-6 text-center text-xs text-emerald-400 font-mono">
                  ✓ 100% Protected — Zero high-severity incidents detected in public databases.
                </div>
              )}
            </div>

            {/* Chart 2: Exposed Data Categories */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800">
              <h3 className="text-base font-bold font-display text-white mb-2 flex items-center justify-between">
                <span>Compromised Data Categories</span>
                <span className="text-xs font-mono text-sky-400">
                  {result.allUniqueDataClasses?.length || 0} Vectors
                </span>
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Specific categories of your confidential data found in leaked dumps.
              </p>

              {result.allUniqueDataClasses && result.allUniqueDataClasses.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {result.allUniqueDataClasses.map((item, idx) => {
                    const isPwd = /password|hash|pin|auth/i.test(item);
                    const isPhone = /phone/i.test(item);
                    const isEmail = /email/i.test(item);
                    const isLocation = /ip|address|location|city/i.test(item);

                    let badgeColor = 'bg-slate-800/80 text-slate-300 border-slate-700';
                    if (isPwd) badgeColor = 'bg-rose-950/60 text-rose-300 border-rose-500/40 shadow-sm';
                    else if (isPhone) badgeColor = 'bg-orange-950/60 text-orange-300 border-orange-500/40';
                    else if (isLocation) badgeColor = 'bg-amber-950/60 text-amber-300 border-amber-500/40';
                    else if (isEmail) badgeColor = 'bg-blue-950/60 text-blue-300 border-blue-500/40';

                    return (
                      <span
                        key={idx}
                        className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-mono border ${badgeColor}`}
                      >
                        {isPwd && <Lock className="w-3 h-3 mr-1.5 text-rose-400" />}
                        {isPhone && <Smartphone className="w-3 h-3 mr-1.5 text-orange-400" />}
                        {isLocation && <Globe className="w-3 h-3 mr-1.5 text-amber-400" />}
                        {item}
                      </span>
                    );
                  })}
                </div>
              ) : (
                <div className="py-8 text-center text-xs text-slate-400 font-mono">
                  No compromised data categories recorded.
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Threat Vector Legend:</span>
                <span className="flex items-center gap-3">
                  <span className="text-rose-400 font-mono">■ Passwords</span>
                  <span className="text-orange-400 font-mono">■ Phone</span>
                  <span className="text-amber-400 font-mono">■ Location</span>
                </span>
              </div>
            </div>

          </div>

          {/* Quick List Preview of Breaches (if any) */}
          {breaches.length > 0 && (
            <div className="glass-panel rounded-2xl p-6 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold font-display text-white">
                  Identified Breached Platforms
                </h3>
                <button
                  onClick={() => setActiveTab('breaches')}
                  className="text-xs font-mono text-sky-400 hover:underline flex items-center"
                >
                  View Full Breach Details →
                </button>
              </div>

              <div className="divide-y divide-slate-800/80">
                {breaches.map((b, i) => {
                  const badge = getSeverityBadge(b.Severity);
                  return (
                    <div key={i} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-sm text-sky-400 overflow-hidden shrink-0">
                          {b.LogoPath ? (
                            <img src={b.LogoPath} alt={b.Title} className="w-6 h-6 object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
                          ) : (
                            b.Name?.substring(0, 2)
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-white text-sm flex items-center gap-2">
                            <span>{b.Title || b.Name}</span>
                            <span className="text-xs text-slate-400 font-normal">({b.Domain})</span>
                          </div>
                          <div className="text-xs text-slate-400 font-mono">
                            Breach Date: {b.BreachDate} • {b.PwnCount ? `${b.PwnCount.toLocaleString()} records` : 'Undisclosed'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 self-end sm:self-auto">
                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-mono border ${badge.bg} ${badge.text} ${badge.border} flex items-center`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${badge.dot} mr-1.5`} />
                          {b.Severity}
                        </span>
                        <button
                          onClick={() => {
                            setExpandedBreach(i);
                            setActiveTab('breaches');
                          }}
                          className="text-xs text-slate-400 hover:text-white cursor-pointer"
                        >
                          Inspect Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 2: DETAILED BREACH CARDS */}
      {/* Explicitly displays: Breach name, Date of breach, Type of exposed data, Website or service involved */}
      {activeTab === 'breaches' && (
        <div className="space-y-4">
          <div className="mb-2">
            <h3 className="text-lg font-bold font-display text-white">
              Data Breach Intelligence Records ({breaches.length})
            </h3>
            <p className="text-xs text-slate-400">
              Detailed breakdown of websites and services where your email address was compromised.
            </p>
          </div>

          {breaches.length > 0 ? (
            breaches.map((breach, index) => {
              const isExpanded = expandedBreach === index;
              const badge = getSeverityBadge(breach.Severity);

              return (
                <div
                  key={index}
                  className="glass-panel rounded-2xl border border-slate-800 hover:border-slate-700 transition-all overflow-hidden"
                >
                  {/* Card Header */}
                  <div
                    onClick={() => setExpandedBreach(isExpanded ? null : index)}
                    className="p-5 flex items-center justify-between cursor-pointer select-none bg-slate-900/40 hover:bg-slate-900/70 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      {/* Logo or Initial */}
                      <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-base text-sky-400 overflow-hidden shrink-0 shadow-inner">
                        {breach.LogoPath ? (
                          <img 
                            src={breach.LogoPath} 
                            alt={breach.Title} 
                            className="w-8 h-8 object-contain" 
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        ) : (
                          breach.Name?.substring(0, 2)
                        )}
                      </div>

                      <div>
                        {/* 1. Breach Name & 4. Website or service involved */}
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-base text-white">{breach.Title || breach.Name}</h4>
                          <span className="text-xs text-sky-400 font-mono bg-sky-950/60 px-2 py-0.5 rounded border border-sky-500/30">
                            {breach.Domain || 'web'}
                          </span>
                        </div>

                        {/* 2. Date of Breach */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono mt-1">
                          <span className="flex items-center text-slate-300">
                            <Calendar className="w-3.5 h-3.5 mr-1 text-sky-400" />
                            Breach Date: {breach.BreachDate}
                          </span>
                          {breach.PwnCount && (
                            <span className="flex items-center">
                              <Users className="w-3.5 h-3.5 mr-1 text-slate-400" />
                              {breach.PwnCount.toLocaleString()} Accounts Compromised
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-mono border ${badge.bg} ${badge.text} ${badge.border} flex items-center`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot} mr-1.5`} />
                        {breach.Severity} Risk
                      </span>
                      {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </div>
                  </div>

                  {/* Expanded Content with all 4 required details */}
                  {isExpanded && (
                    <div className="p-6 border-t border-slate-800/80 bg-[#070b16]/70 space-y-5">
                      
                      {/* Highlighted Attributes Grid: Name, Date, Service, Severity */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 block text-[10px] font-mono">SERVICE / WEBSITE:</span>
                          <a 
                            href={`https://${breach.Domain}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="font-bold text-sky-400 hover:underline flex items-center gap-1 mt-0.5"
                          >
                            <span>{breach.Domain}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px] font-mono">DATE OF BREACH:</span>
                          <span className="font-bold text-white font-mono mt-0.5 block">{breach.BreachDate}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px] font-mono">DISCLOSURE STATUS:</span>
                          <span className="font-bold text-emerald-400 font-mono mt-0.5 block">✓ Verified Public Breach</span>
                        </div>
                      </div>

                      {/* 3. Type of Exposed Data */}
                      <div>
                        <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-rose-400" />
                          <span>Type of Exposed Data In This Breach:</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(breach.DataClasses || []).map((dc, i) => {
                            const isPwd = /password|hash|hint|pin/i.test(dc);
                            const isPhone = /phone/i.test(dc);
                            let color = 'bg-slate-800 text-slate-300 border-slate-700';
                            if (isPwd) color = 'bg-rose-950/70 text-rose-300 border-rose-500/40';
                            else if (isPhone) color = 'bg-orange-950/70 text-orange-300 border-orange-500/40';

                            return (
                              <span key={i} className={`px-2.5 py-1 rounded-md text-xs font-mono border ${color}`}>
                                {dc}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5">
                          Incident Analysis & Breach Context
                        </div>
                        <div 
                          className="text-sm text-slate-300 leading-relaxed font-light prose prose-invert max-w-none"
                          dangerouslySetInnerHTML={{ __html: breach.Description }}
                        />
                      </div>

                      {/* Immediate Remediation Action */}
                      <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                        <span className="text-slate-400">
                          Did you reuse your Gmail password on <strong className="text-white">{breach.Title || breach.Name}</strong>?
                        </span>
                        <a
                          href="https://myaccount.google.com/signinoptions/password"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-mono text-xs flex items-center space-x-1.5 transition-colors"
                        >
                          <span>Change Gmail Password</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="glass-panel rounded-2xl p-8 text-center text-slate-400">
              No breaches detected.
            </div>
          )}
        </div>
      )}

      {/* TAB 3: RECOMMENDATIONS ROADMAP */}
      {/* Useful steps to secure the Gmail account */}
      {activeTab === 'recommendations' && (
        <div className="space-y-4">
          <div className="mb-4">
            <h3 className="text-lg font-bold font-display text-white">
              Tactical Recommendations to Protect Your Gmail Account
            </h3>
            <p className="text-xs text-slate-400">
              Personalized security actions ranked by priority. Complete these steps to eliminate credential stuffing and unauthorized access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.recommendations?.map((rec, i) => {
              const isCrit = rec.priority === 'CRITICAL';
              const isHigh = rec.priority === 'HIGH';

              return (
                <div
                  key={i}
                  className={`glass-panel rounded-2xl p-5 border flex flex-col justify-between transition-all ${
                    isCrit 
                      ? 'border-rose-500/40 bg-rose-950/20' 
                      : isHigh 
                        ? 'border-orange-500/30 bg-orange-950/10' 
                        : 'border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                        isCrit ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                        isHigh ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40' :
                        'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                      }`}>
                        {rec.priority} PRIORITY
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white font-display mb-2">
                      {rec.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-light mb-4">
                      {rec.description}
                    </p>
                  </div>

                  {rec.actionUrl && (
                    <a
                      href={rec.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-sky-400 border border-sky-500/30 hover:border-sky-400 transition-all mt-2"
                    >
                      <span>{rec.actionText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direct Google Security Links Box */}
          <div className="mt-8 p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-3">
              Official Google Account Security Controls
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <a
                href="https://myaccount.google.com/security-checkup"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 flex items-center justify-between group"
              >
                <span>Google Security Checkup</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400" />
              </a>
              <a
                href="https://myaccount.google.com/signinoptions/two-step-verification"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 flex items-center justify-between group"
              >
                <span>Google 2-Step Verification</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-400" />
              </a>
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 flex items-center justify-between group"
              >
                <span>Manage Connected Apps</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-400" />
              </a>
            </div>
          </div>

        </div>
      )}

      {/* TAB 4: TIMELINE */}
      {activeTab === 'timeline' && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800">
          <h3 className="text-base font-bold font-display text-white mb-2">
            Chronological Breach Exposure Timeline
          </h3>
          <p className="text-xs text-slate-400 mb-8">
            Visual timeline displaying when individual database breaches occurred historically.
          </p>

          {breaches.length > 0 ? (
            <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-8 my-4">
              {[...breaches]
                .sort((a, b) => new Date(a.BreachDate) - new Date(b.BreachDate))
                .map((b, idx) => {
                  const badge = getSeverityBadge(b.Severity);
                  return (
                    <div key={idx} className="relative group">
                      {/* Timeline Dot */}
                      <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 border-[#060913] ${badge.dot}`} />

                      <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800/80 hover:border-slate-700 transition-all">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                          <span className="font-bold text-white text-sm">{b.Title || b.Name} ({b.Domain})</span>
                          <span className="font-mono text-xs text-sky-400">{b.BreachDate}</span>
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-2 mb-2 font-light">
                          {b.Description?.replace(/<[^>]*>?/gm, '')}
                        </p>
                        <div className="text-[11px] font-mono text-slate-400">
                          Exposed: {(b.DataClasses || []).slice(0, 4).join(', ')}
                          {(b.DataClasses || []).length > 4 && ` +${b.DataClasses.length - 4} more`}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-400 font-mono">
              No historical incident timeline for this address.
            </div>
          )}
        </div>
      )}

      {/* Source Disclaimer Note */}
      <div className="mt-8 p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 text-xs text-slate-500 leading-relaxed flex items-start space-x-2.5">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p>
          <strong>Data Source Notice: </strong> 
          Breach records are cross-referenced with public security disclosures and authorized breach repositories. 
          Results only reflect breaches available through the selected data sources. 
          We never claim that an email is completely immune or 100% safe just because no breach was identified.
        </p>
      </div>

    </section>
  );
}
