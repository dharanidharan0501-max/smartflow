import React from 'react';
import { Cpu, Smartphone, Radio, Globe, Sparkles, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';

export function FutureRoadmapPage() {
  const roadmaps = [
    {
      title: 'AI-Based Waiting-Time Prediction',
      icon: Cpu,
      status: 'Research & Modeling Phase',
      tag: 'Machine Learning',
      desc: 'Moving from simple linear estimations to Machine Learning regression models trained on historical patient consultations, OPD surges, and physician service rate distributions.',
      benefits: [
        'Forecasts peak waiting times hours in advance',
        'Suggests optimal staff and doctor re-allocations dynamically',
        'Accounts for unexpected patient complications and delays'
      ]
    },
    {
      title: 'Dedicated Native Mobile Application',
      icon: Smartphone,
      status: 'Planned for Phase 2',
      tag: 'iOS & Android (React Native)',
      desc: 'A patient companion app featuring native Firebase Cloud Messaging (FCM) background push notifications, turn-by-turn indoor hospital maps, and digital prescription downloads.',
      benefits: [
        'Direct push notifications when 2 patients remain ahead',
        'Biometric check-in and digital health record locker',
        'Offline token QR code storage'
      ]
    },
    {
      title: 'IoT-Based Patient Location Tracking',
      icon: Radio,
      status: 'Hardware Prototype Ready',
      tag: 'BLE Beacons & RFID',
      desc: 'Integrating Bluetooth Low Energy (BLE) smart bands or RFID cards to auto-detect when a patient enters the Radiology waiting room, Pharmacy queue, or exits the consultation door.',
      benefits: [
        'Zero manual check-ins between connected departments',
        'Prevents lost patients in large multi-building hospital campuses',
        'Real-time crowd heatmaps for hospital floor supervisors'
      ]
    },
    {
      title: 'Multilingual & AI Chatbot Assistant',
      icon: Globe,
      status: 'NLP Pipeline Design',
      tag: 'Voice & Regional NLP',
      desc: 'Support for regional languages (Tamil, Hindi, Telugu, Kannada) along with a conversational voice and text assistant guiding first-time visitors through registration and clinic directions.',
      benefits: [
        'Voice token generation for elderly and illiterate patients',
        'Instant answers to FAQ: parking, pharmacy timings, test preparations',
        'Seamless regional language translation of doctor consultation notes'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
          Slide 18 Reference
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Future Work & Production Roadmap
        </h1>
        <p className="text-slate-600 text-sm">
          Strategic technological enhancements planned for Phase 2 deployment of SmartFlow at Hindusthan College of Engineering and Technology.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {roadmaps.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="bg-white rounded-3xl p-7 border border-slate-200 shadow-card hover:shadow-card-hover transition space-y-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-xs font-semibold text-amber-700">{item.status}</span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.desc}</p>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Planned Capabilities</span>
                  {item.benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 text-[11px] text-slate-400 border-t border-slate-100 flex items-center justify-between">
                <span>Academic Roadmap Milestone</span>
                <span className="font-semibold text-sky-600 flex items-center gap-1">
                  Phase II <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
