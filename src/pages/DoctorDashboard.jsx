import React, { useState, useEffect } from 'react';
import { 
  Stethoscope, Users, Clock, CheckCircle2, PhoneCall, 
  Search, FileText, ChevronRight, AlertCircle, Play, 
  Check, Eye, X, Sparkles, Building, RefreshCw 
} from 'lucide-react';
import { dataService } from '../services/dataService';
import { playTokenCalledChime, playSuccessChime } from '../utils/sound';

export function DoctorDashboard({ showToast, soundEnabled }) {
  const [selectedDoctorId, setSelectedDoctorId] = useState(1); // default: Dr. R. Karthikeyan (Cardiology)
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [fullQueue, setFullQueue] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All');
  
  // Consultation active notes state
  const [activeNotes, setActiveNotes] = useState('');
  const [viewDetailPatient, setViewDetailPatient] = useState(null);

  const refreshData = () => {
    const docs = dataService.getDoctors();
    const depts = dataService.getDepartments();
    const queue = dataService.getFullQueue();
    setDoctors(docs);
    setDepartments(depts);
    setFullQueue(queue);
  };

  useEffect(() => {
    refreshData();
    const unsubscribe = dataService.subscribe(() => {
      refreshData();
    });
    return () => unsubscribe();
  }, []);

  const currentDoctor = doctors.find(d => d.doctor_id === Number(selectedDoctorId)) || doctors[0];
  const doctorDept = departments.find(d => d.department_id === currentDoctor?.department_id);

  // Filter queues relevant to this doctor's department or doctor
  const doctorQueue = fullQueue.filter(item => {
    // Matches this department
    const matchesDept = item.department_id === currentDoctor?.department_id;
    if (!matchesDept) return false;

    // Search filter
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const matchesSearch = item.token_number.toLowerCase().includes(q) ||
        item.patient_name.toLowerCase().includes(q) ||
        item.visit_reason.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }

    // Status filter
    if (selectedStatusFilter !== 'All' && item.status !== selectedStatusFilter) {
      return false;
    }

    return true;
  });

  // KPI Calculations
  const waitingPatients = doctorQueue.filter(q => q.status === 'Waiting');
  const inConsultationPatient = doctorQueue.find(q => q.status === 'In Consultation');
  const completedTodayCount = doctorQueue.filter(q => q.status === 'Completed').length + 12; // includes early shift
  const avgWaitMins = doctorDept?.avg_consult_time_mins || 15;

  // Actions
  const handleCallNext = async () => {
    try {
      const res = await dataService.callNextPatient({
        doctor_id: currentDoctor.doctor_id,
        department_id: currentDoctor.department_id
      });
      if (soundEnabled) playTokenCalledChime();
      showToast(`Token ${res.token_number} called to Room ${currentDoctor.room_no}! Patient status updated to 'In Consultation'`, 'success');
      setActiveNotes('');
    } catch (err) {
      showToast(err.message, 'warning');
    }
  };

  const handleCompleteConsultation = async (queueId) => {
    try {
      await dataService.updateQueueStatus(queueId, 'Completed', activeNotes || 'Consultation complete. Routine follow-up.');
      if (soundEnabled) playSuccessChime();
      showToast('Consultation marked as completed! Patient routed to Pharmacy/Billing.', 'success');
      setActiveNotes('');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleStartConsultation = async (queueId) => {
    try {
      await dataService.updateQueueStatus(queueId, 'In Consultation');
      if (soundEnabled) playTokenCalledChime();
      showToast('Patient moved to Consultation room.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Bar with Doctor Selector & Room Info */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center shadow-xs">
            <Stethoscope className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {currentDoctor?.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-100 text-teal-800">
                Active On-Duty
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
              <span>{currentDoctor?.specialization}</span> • 
              <span className="font-semibold text-slate-700">Room: {currentDoctor?.room_no}</span> • 
              <span>{doctorDept?.name}</span>
            </p>
          </div>
        </div>

        {/* Doctor Switcher Dropdown */}
        <div className="flex items-center gap-3">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:block">
            Switch Doctor:
          </label>
          <select
            value={selectedDoctorId}
            onChange={(e) => setSelectedDoctorId(Number(e.target.value))}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-2xs"
          >
            {doctors.map(d => (
              <option key={d.doctor_id} value={d.doctor_id}>
                {d.name} ({d.specialization.split(' ')[0]})
              </option>
            ))}
          </select>

          <button
            onClick={handleCallNext}
            className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 flex items-center gap-2 transition"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call Next Patient</span>
          </button>
        </div>
      </div>

      {/* 4 Summary KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Patients Waiting</span>
            <span className="text-3xl font-extrabold text-amber-600 mt-1 block">{waitingPatients.length}</span>
            <span className="text-[11px] text-slate-400">In department queue</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">In Consultation</span>
            <span className="text-3xl font-extrabold text-sky-600 mt-1 block">
              {inConsultationPatient ? '1' : '0'}
            </span>
            <span className="text-[11px] text-slate-400">
              {inConsultationPatient ? inConsultationPatient.token_number : 'Room empty'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
            <Stethoscope className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Completed Today</span>
            <span className="text-3xl font-extrabold text-emerald-600 mt-1 block">{completedTodayCount}</span>
            <span className="text-[11px] text-slate-400">Patients evaluated</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Avg. Wait Time</span>
            <span className="text-3xl font-extrabold text-slate-800 mt-1 block">{avgWaitMins} <span className="text-sm font-medium text-slate-500">mins</span></span>
            <span className="text-[11px] text-slate-400">Target: &lt; 20 mins</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* ACTIVE CONSULTATION WORKSPACE (If patient is in room) */}
      {inConsultationPatient && (
        <div className="bg-gradient-to-r from-teal-50 via-sky-50 to-white rounded-3xl border-2 border-teal-500/40 p-6 sm:p-7 shadow-lg shadow-teal-500/5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-teal-200/60 mb-5">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-teal-500 animate-ping" />
              <div>
                <span className="text-[11px] font-extrabold text-teal-800 uppercase tracking-wider">
                  Active Consultation in Progress
                </span>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-2xl font-mono font-extrabold text-teal-900">
                    {inConsultationPatient.token_number}
                  </span>
                  <span className="text-lg font-bold text-slate-900">
                    {inConsultationPatient.patient_name}
                  </span>
                  <span className="text-xs text-slate-500">
                    ({inConsultationPatient.patient_age} yrs • {inConsultationPatient.patient_gender} • {inConsultationPatient.patient_contact})
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleCompleteConsultation(inConsultationPatient.queue_id)}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-2 transition"
            >
              <Check className="w-4 h-4" />
              <span>Mark Consultation Complete</span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                Patient Reported Symptoms / Visit Reason
              </span>
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-xs text-slate-700 leading-relaxed min-h-[85px]">
                {inConsultationPatient.visit_reason || 'General health evaluation'}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                Clinical Diagnosis & Consultation Notes
              </span>
              <textarea
                rows={3}
                value={activeNotes}
                onChange={(e) => setActiveNotes(e.target.value)}
                placeholder="Enter prescription, advised diagnostics (ECG, CBC), or follow-up instructions..."
                className="w-full p-3 rounded-2xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* SEARCHABLE PATIENT QUEUE TABLE (Module 3) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Table Filters & Search */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search token, patient name..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
              {['All', 'Waiting', 'In Consultation', 'Completed'].map(st => (
                <button
                  key={st}
                  onClick={() => setSelectedStatusFilter(st)}
                  className={`px-3 py-1 rounded-lg transition ${
                    selectedStatusFilter === st ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs text-slate-500 font-medium self-end sm:self-auto">
            Showing {doctorQueue.length} patients in <strong>{doctorDept?.name}</strong>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
              <tr>
                <th className="px-6 py-3.5">Token</th>
                <th className="px-6 py-3.5">Patient Details</th>
                <th className="px-6 py-3.5">Reason for Visit</th>
                <th className="px-6 py-3.5">Queue Pos</th>
                <th className="px-6 py-3.5">Est. Wait</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Doctor Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {doctorQueue.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-slate-400">
                    No patients match your search criteria in this department.
                  </td>
                </tr>
              ) : (
                doctorQueue.map((item) => (
                  <tr key={item.queue_id} className="hover:bg-slate-50/60 transition">
                    <td className="px-6 py-4 font-mono font-bold text-sky-700 text-sm">
                      {item.token_number}
                      {item.priority !== 'Normal' && (
                        <span className="block text-[10px] text-purple-600 font-sans font-bold">
                          {item.priority}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{item.patient_name}</div>
                      <div className="text-[11px] text-slate-400">
                        {item.patient_age} yrs • {item.patient_gender}
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate text-slate-700">
                      {item.visit_reason}
                    </td>
                    <td className="px-6 py-4">
                      {item.status === 'Waiting' ? (
                        <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          #{item.position}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {item.status === 'Waiting' ? `${item.est_wait_time}m` : '—'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        item.status === 'In Consultation' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                        item.status === 'Completed' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                        'bg-sky-100 text-sky-800 border-sky-200'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => setViewDetailPatient(item)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                        title="View Full Visit Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      {item.status === 'Waiting' && (
                        <button
                          onClick={() => handleStartConsultation(item.queue_id)}
                          className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] transition"
                        >
                          Start Consult
                        </button>
                      )}

                      {item.status === 'In Consultation' && (
                        <button
                          onClick={() => handleCompleteConsultation(item.queue_id)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition"
                        >
                          Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL */}
      {viewDetailPatient && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xl font-extrabold text-sky-600">
                  {viewDetailPatient.token_number}
                </span>
                <span className="font-bold text-slate-800">Visit Clinical Details</span>
              </div>
              <button
                onClick={() => setViewDetailPatient(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl">
                <div>
                  <span className="text-slate-400 block">Patient Name</span>
                  <span className="font-bold text-slate-800">{viewDetailPatient.patient_name}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Demographics</span>
                  <span className="font-bold text-slate-800">{viewDetailPatient.patient_age} yrs, {viewDetailPatient.patient_gender}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Phone</span>
                  <span className="font-bold text-slate-800">{viewDetailPatient.patient_contact || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Check-in Time</span>
                  <span className="font-bold text-slate-800">{viewDetailPatient.check_in_time}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 block mb-1">Chief Complaints / Visit Reason:</span>
                <p className="p-3 bg-slate-50 rounded-xl text-slate-800 leading-relaxed font-medium">
                  {viewDetailPatient.visit_reason}
                </p>
              </div>

              {viewDetailPatient.notes && (
                <div>
                  <span className="text-slate-400 block mb-1">Doctor Observation Notes:</span>
                  <p className="p-3 bg-teal-50 rounded-xl text-teal-900 leading-relaxed font-medium">
                    {viewDetailPatient.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setViewDetailPatient(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
