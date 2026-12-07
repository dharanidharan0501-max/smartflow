import React from 'react';
import { ClipboardCheck, Clock, Stethoscope, CheckCircle2 } from 'lucide-react';

export function QueueStepper({ status }) {
  const steps = [
    { key: 'Registered', label: 'Registered', icon: ClipboardCheck, desc: 'Profile created & Token issued' },
    { key: 'Waiting', label: 'Waiting', icon: Clock, desc: 'In queue for consultation' },
    { key: 'In Consultation', label: 'In Consultation', icon: Stethoscope, desc: 'Doctor currently evaluating' },
    { key: 'Completed', label: 'Completed', icon: CheckCircle2, desc: 'Consultation & Prescription done' },
  ];

  const getStepIndex = (st) => {
    switch (st) {
      case 'Registered': return 0;
      case 'Waiting': return 1;
      case 'In Consultation': return 2;
      case 'Completed': return 3;
      default: return 1;
    }
  };

  const currentIndex = getStepIndex(status);

  return (
    <div className="w-full py-4">
      <div className="grid grid-cols-4 gap-2 relative">
        
        {/* Connecting line behind icons */}
        <div className="absolute top-5 left-8 right-8 h-1 bg-slate-200 -z-0 hidden sm:block">
          <div
            className="h-full bg-gradient-to-r from-sky-500 to-teal-500 transition-all duration-500"
            style={{ width: `${(currentIndex / 3) * 100}%` }}
          />
        </div>

        {steps.map((step, idx) => {
          const isDone = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const StepIcon = step.icon;

          return (
            <div key={step.key} className="flex flex-col items-center text-center z-10">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm ${
                  isCurrent
                    ? 'bg-sky-600 text-white ring-4 ring-sky-100 shadow-sky-500/30 scale-110'
                    : isDone
                    ? 'bg-teal-600 text-white shadow-teal-500/20'
                    : 'bg-white text-slate-400 border border-slate-200'
                }`}
              >
                <StepIcon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-semibold mt-2.5 ${isCurrent ? 'text-sky-700' : isDone ? 'text-teal-700' : 'text-slate-400'}`}>
                {step.label}
              </span>
              <span className="text-[10px] text-slate-400 hidden md:block mt-0.5 max-w-[110px] leading-tight">
                {step.desc}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
