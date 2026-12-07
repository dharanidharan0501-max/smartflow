import React from 'react';
import { Clock, MapPin, User, Stethoscope, AlertCircle, Calendar } from 'lucide-react';

export function TokenCard({ item, isLive = true }) {
  if (!item) return null;

  const getStatusColor = (st) => {
    switch (st) {
      case 'In Consultation':
        return 'bg-amber-100 text-amber-800 border-amber-200 animate-pulse';
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Waiting':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xl shadow-slate-200/50 relative overflow-hidden">
      {/* Decorative top hospital bar */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-sky-500 via-teal-500 to-sky-600" />

      {/* Header with Token & Live Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-bold tracking-wider uppercase text-slate-400">Digital Patient Token</span>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-sky-700 font-mono">
              {item.token_number}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(item.status)}`}>
              {item.status}
            </span>
          </div>
        </div>

        {/* Priority Badge */}
        {item.priority && item.priority !== 'Normal' && (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {item.priority}
          </span>
        )}
      </div>

      {/* Patient details & Department */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-slate-100 text-sm">
        <div className="space-y-1">
          <span className="text-xs text-slate-400 font-medium">Patient Name</span>
          <p className="font-bold text-slate-900 flex items-center gap-1.5 text-base">
            <User className="w-4 h-4 text-sky-600" /> {item.patient_name}
            {item.patient_age ? <span className="text-xs font-normal text-slate-500">({item.patient_age} yrs, {item.patient_gender})</span> : null}
          </p>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-slate-400 font-medium">Department</span>
          <p className="font-semibold text-slate-800 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-teal-600" /> {item.department_name}
          </p>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-slate-400 font-medium">Assigned Physician</span>
          <p className="font-semibold text-slate-800 flex items-center gap-1.5">
            <Stethoscope className="w-4 h-4 text-indigo-600" /> {item.doctor_name || 'Assigned on arrival'}
          </p>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-slate-400 font-medium">Consultation Room</span>
          <p className="font-semibold text-slate-800">
            {item.room_no || 'Consultation Desk'}
          </p>
        </div>
      </div>

      {/* Live queue metrics */}
      <div className="grid grid-cols-2 gap-4 pt-5">
        <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-100">
          <span className="text-xs text-sky-800 font-medium block">Queue Position</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-extrabold text-sky-900">
              {item.status === 'Completed' ? '✓' : item.status === 'In Consultation' ? 'Now' : `#${item.position || 1}`}
            </span>
            {item.status === 'Waiting' && (
              <span className="text-xs text-sky-700 font-medium">in line</span>
            )}
          </div>
          <p className="text-[11px] text-sky-600 mt-0.5">
            {item.status === 'In Consultation' ? 'Inside consultation room' : item.status === 'Completed' ? 'Visit finished' : `${Math.max(0, (item.position || 1) - 1)} patients ahead`}
          </p>
        </div>

        <div className="bg-teal-50/70 p-4 rounded-2xl border border-teal-100">
          <span className="text-xs text-teal-800 font-medium block">Est. Waiting Time</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-extrabold text-teal-900">
              {item.status === 'Completed' ? '0' : item.status === 'In Consultation' ? '0' : `~${item.est_wait_time || 12}`}
            </span>
            <span className="text-xs text-teal-700 font-medium">mins</span>
          </div>
          <p className="text-[11px] text-teal-600 mt-0.5">Dynamic queue calculation</p>
        </div>
      </div>

      {/* Reason for visit */}
      {item.visit_reason && (
        <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600">
          <span className="font-semibold text-slate-700">Reason for visit:</span> {item.visit_reason}
        </div>
      )}
    </div>
  );
}
