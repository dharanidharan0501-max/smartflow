import React from 'react';
import { 
  Activity, ArrowRight, Clock, Users, ShieldCheck, Bell, 
  BarChart3, CheckCircle2, ChevronRight, Stethoscope, 
  Layers, Hospital, ArrowUpRight, AlertCircle, FileSpreadsheet, Sparkles
} from 'lucide-react';

export function LandingPage({ onGetStarted, onLaunchDemo, onSelectRole }) {
  const journeyStages = [
    { step: '01', title: 'Check-In & Registration', desc: 'Patient registers via web/kiosk with visit symptoms', icon: Users, color: 'text-sky-600 bg-sky-50' },
    { step: '02', title: 'Digital Token Generation', desc: 'Instant unique token (e.g. SF-101) with department code', icon: Activity, color: 'text-teal-600 bg-teal-50' },
    { step: '03', title: 'Smart Waiting Queue', desc: 'Real-time position tracking and dynamic wait time forecast', icon: Clock, color: 'text-amber-600 bg-amber-50' },
    { step: '04', title: 'Doctor Consultation', desc: 'Physician calls next token and inputs clinical notes', icon: Stethoscope, color: 'text-indigo-600 bg-indigo-50' },
    { step: '05', title: 'Diagnostics & Labs', desc: 'Hassle-free transfer to Phlebotomy or X-Ray departments', icon: Layers, color: 'text-purple-600 bg-purple-50' },
    { step: '06', title: 'Pharmacy & Billing', desc: 'Instant discharge handoff and digital medicine dispensation', icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
  ];

  const features = [
    {
      title: 'Digital Registration',
      desc: 'Eliminates paper forms with structured check-in, auto visit ID generation, and validation.',
      icon: Users,
      badge: 'Module 1'
    },
    {
      title: 'Smart Queue Engine',
      desc: 'Dynamic queue ordering, priority tagging for senior citizens and emergency cases, and real-time wait times.',
      icon: Clock,
      badge: 'Module 2'
    },
    {
      title: 'Doctor Consultation Station',
      desc: 'One-click "Call Next Patient", active consultation timers, and integrated clinical observation notes.',
      icon: Stethoscope,
      badge: 'Module 3'
    },
    {
      title: 'Real-Time In-App Alerts',
      desc: 'Instant notifications when queue position advances or doctor summons token to a specific room.',
      icon: Bell,
      badge: 'Module 4'
    },
    {
      title: 'Executive Analytics & CSV Export',
      desc: 'Hospital-wide KPIs, department workload distributions, throughput trends, and downloadable CSV audits.',
      icon: BarChart3,
      badge: 'Module 5'
    },
    {
      title: 'Centralized Relational Store',
      desc: 'Normalized 6-entity schema (Patient, Appointment, Doctor, Department, Queue, Notification) with role access.',
      icon: ShieldCheck,
      badge: 'Core Architecture'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-sky-500 selection:text-white">
      
      {/* College Mini-Project Hero Announcement Bar */}
      <div className="bg-gradient-to-r from-navy-900 via-slate-900 to-sky-950 text-white text-xs py-2.5 px-4 text-center border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2">
          <span className="bg-sky-500/20 text-sky-300 font-semibold px-2 py-0.5 rounded-full border border-sky-400/30 text-[11px]">
            Mini Project Prototype
          </span>
          <span className="text-slate-300">
            Department of Computer Science and Engineering — <strong>Hindusthan College of Engineering and Technology</strong>
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold border border-sky-200/80">
                <Sparkles className="w-4 h-4 text-sky-500" />
                <span>Next-Generation Healthcare SaaS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Smarter Patient Flow. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-teal-600 to-sky-700">
                  Better Hospital Care.
                </span>
              </h1>

              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                A digitized hospital workflow platform replacing chaotic waiting rooms with automatic digital tokens, live queue positions, cross-department handoffs, and centralized doctor dashboards.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onGetStarted}
                  className="px-7 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm shadow-lg shadow-sky-600/25 flex items-center gap-2 transition transform hover:-translate-y-0.5"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onLaunchDemo}
                  className="px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-md flex items-center gap-2 transition"
                >
                  <Activity className="w-4 h-4 text-sky-400" />
                  <span>View Live Demo</span>
                </button>
              </div>

              {/* Direct Role Test Buttons for Examiners / Viva */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Quick Viva Roles:</span>
                <button
                  onClick={() => onSelectRole('patient')}
                  className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-medium border border-sky-200 transition"
                >
                  👤 Patient (SF-101)
                </button>
                <button
                  onClick={() => onSelectRole('doctor')}
                  className="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 font-medium border border-teal-200 transition"
                >
                  🩺 Doctor Station
                </button>
                <button
                  onClick={() => onSelectRole('admin')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-medium border border-indigo-200 transition"
                >
                  🛡️ Admin Control
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Live Queue Card Preview */}
            <div className="lg:col-span-5">
              <div className="bg-gradient-to-b from-slate-900 to-slate-950 rounded-3xl p-6 text-white shadow-2xl border border-slate-800 relative">
                
                {/* Header bar */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-semibold text-slate-300">smartflow.hospital / queue-display</span>
                  </div>
                  <span className="text-[10px] bg-sky-500/20 text-sky-300 font-bold px-2 py-0.5 rounded border border-sky-400/30">
                    LIVE OPD
                  </span>
                </div>

                {/* Queue Summary KPIs */}
                <div className="grid grid-cols-3 gap-2 py-4">
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/50 text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-medium">Waiting</span>
                    <p className="text-xl font-bold text-amber-400">18</p>
                  </div>
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/50 text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-medium">In Consult</span>
                    <p className="text-xl font-bold text-sky-400">6</p>
                  </div>
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/50 text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-medium">Served Today</span>
                    <p className="text-xl font-bold text-emerald-400">42</p>
                  </div>
                </div>

                {/* Live Sample Queue Table matching PPT Slide 14 */}
                <div className="mt-2 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 px-3 pb-1">
                    <span>TOKEN</span>
                    <span>PATIENT</span>
                    <span>DEPARTMENT</span>
                    <span>STATUS</span>
                  </div>

                  <div className="bg-slate-800/90 p-3 rounded-xl flex items-center justify-between border border-slate-700/60">
                    <span className="font-mono font-bold text-sky-400">SF-101</span>
                    <span className="font-medium text-slate-200">R. Ramesh Kumar</span>
                    <span className="text-slate-400">Cardiology</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Waiting (#1)
                    </span>
                  </div>

                  <div className="bg-slate-800/90 p-3 rounded-xl flex items-center justify-between border border-sky-500/40 ring-1 ring-sky-500/30">
                    <span className="font-mono font-bold text-emerald-400">SF-102</span>
                    <span className="font-medium text-slate-200">S. Priya Dharshini</span>
                    <span className="text-slate-400">General Med</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30 animate-pulse">
                      In Room A-102
                    </span>
                  </div>

                  <div className="bg-slate-800/90 p-3 rounded-xl flex items-center justify-between border border-slate-700/60">
                    <span className="font-mono font-bold text-slate-300">SF-103</span>
                    <span className="font-medium text-slate-200">M. Iqbal Ahmed</span>
                    <span className="text-slate-400">Orthopedics</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Waiting (#1)
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Avg Wait: ~14 mins</span>
                  <span className="text-sky-400 flex items-center gap-1 font-medium">
                    Auto-Refreshed <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Patient Journey Flow Diagram (Slide 9 & 10) */}
      <section className="py-16 bg-slate-100/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
              Seamless Patient Journey
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-3">
              How SmartFlow Coordinates Patient Care
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Every touchpoint is synchronized in real time from hospital entry to consultation and billing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {journeyStages.map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.step} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition relative flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-extrabold text-slate-400 font-mono">{st.step}</span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center my-3 ${st.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">{st.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-snug">{st.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problem Statement vs SmartFlow Solution Comparison (Slide 8 & 9) */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Why Traditional Hospital Queues Fail
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Hospitals still rely on manual, disconnected processes to move patients between departments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Traditional Problems */}
            <div className="bg-rose-50/50 rounded-3xl p-7 border border-rose-100 space-y-4">
              <div className="flex items-center gap-2.5 text-rose-700 font-bold text-lg">
                <AlertCircle className="w-5 h-5" />
                <span>Traditional Hospital System</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span><strong>Physical Paper Queues:</strong> Patients crowd waiting corridors with no idea of their remaining wait time.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span><strong>Siloed Departments:</strong> Laboratory, Cardiology, and Pharmacy do not share a synchronized view of patient movement.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span><strong>Doctor Inefficiency:</strong> Doctors manually shout or call tokens, leading to wasted consultation hours.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span><strong>Zero Admin Visibility:</strong> Hospital administrators cannot detect delayed departments or overloaded doctors.</span>
                </li>
              </ul>
            </div>

            {/* SmartFlow Solution */}
            <div className="bg-sky-50/50 rounded-3xl p-7 border border-sky-100 space-y-4">
              <div className="flex items-center gap-2.5 text-sky-800 font-bold text-lg">
                <CheckCircle2 className="w-5 h-5 text-sky-600" />
                <span>SmartFlow Modern Solution</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="text-sky-600 font-bold">✓</span>
                  <span><strong>Digital Token Issuance:</strong> Unique tokens (SF-101) with live queue position and dynamic wait estimations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-sky-600 font-bold">✓</span>
                  <span><strong>Centralized Shared State:</strong> All departments see real-time updates as patients move through their care path.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-sky-600 font-bold">✓</span>
                  <span><strong>One-Click Doctor Station:</strong> Doctors summon next patient with audio alert and register clinical notes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-sky-600 font-bold">✓</span>
                  <span><strong>Executive Analytics:</strong> Real-time workload graphs, throughput charts, and 1-click CSV report downloads.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Five Core Modules (PPT Slide 11) */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
              Project Architecture
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-3">
              The Five Core Modules
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Powering hospital operations with unified state management and role-based permissions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card hover:shadow-card-hover transition group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{feat.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Credits & Team (PPT Slide 20) */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-navy-900 to-slate-950 rounded-3xl p-8 sm:p-10 text-white shadow-xl">
            <div className="max-w-3xl">
              <span className="text-sky-400 font-bold text-xs uppercase tracking-wider">
                Academic Project Review & Viva
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mt-2 text-white">
                Hindusthan College of Engineering and Technology
              </h3>
              <p className="text-slate-300 text-sm mt-1">
                Department of Computer Science & Engineering — Bachelor of Engineering Mini Project
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mt-8 pt-6 border-t border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 uppercase tracking-wider font-semibold block mb-2">Project Guide</span>
                <p className="font-bold text-slate-100 text-sm">Dr. Karthikeyan K, M.E., Ph.D.</p>
                <p className="text-slate-400">Department of Computer Science & Engineering</p>
              </div>

              <div>
                <span className="text-slate-400 uppercase tracking-wider font-semibold block mb-2">Student Team Members</span>
                <div className="flex flex-wrap gap-2">
                  {['Dharani Dharan D', 'Eshwar M', 'Dhanusu R', 'Aravinth M', 'Akash M'].map((m) => (
                    <span key={m} className="bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 font-medium">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 bg-slate-100 text-slate-500 text-xs border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-600" />
            <span className="font-bold text-slate-700">SmartFlow</span>
            <span>— Smart Hospital Patient Flow Management System</span>
          </div>
          <p>© 2026 Department of CSE, Hindusthan College of Engineering and Technology.</p>
        </div>
      </footer>

    </div>
  );
}
