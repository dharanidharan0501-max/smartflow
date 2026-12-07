import React, { useState, useEffect } from 'react';
import { 
  PlusCircle, Clock, CheckCircle2, AlertCircle, User, 
  MapPin, Stethoscope, Calendar, Phone, Activity, FileText, ArrowRight, Sparkles 
} from 'lucide-react';
import { dataService } from '../services/dataService';
import { TokenCard } from '../components/TokenCard';
import { QueueStepper } from '../components/QueueStepper';
import { playSuccessChime } from '../utils/sound';

export function PatientDashboard({ showToast, soundEnabled }) {
  const [activeTab, setActiveTab] = useState('active-token'); // 'active-token' | 'register' | 'history'
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [fullQueue, setFullQueue] = useState([]);
  const [currentPatientToken, setCurrentPatientToken] = useState('SF-101'); // default to sample token SF-101 (Ramesh Kumar)

  // Registration Form State
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    contact_no: '',
    email: '',
    blood_group: 'B+',
    department_id: '1',
    doctor_id: '',
    visit_reason: '',
    priority: 'Normal'
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync state from dataService
  const refreshData = () => {
    setDepartments(dataService.getDepartments());
    setDoctors(dataService.getDoctors());
    setFullQueue(dataService.getFullQueue());
  };

  useEffect(() => {
    refreshData();
    const unsubscribe = dataService.subscribe(() => {
      refreshData();
    });
    return () => unsubscribe();
  }, []);

  // Find currently selected token details
  const activeTokenItem = fullQueue.find(q => q.token_number === currentPatientToken) || fullQueue[0];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full name is required';
    if (!formData.age || Number(formData.age) <= 0 || Number(formData.age) > 125) {
      errors.age = 'Enter a valid age (1-125)';
    }
    if (!formData.contact_no.trim() || formData.contact_no.length < 10) {
      errors.contact_no = 'Enter a valid 10-digit mobile number';
    }
    if (!formData.visit_reason.trim()) {
      errors.visit_reason = 'Please describe the reason for visit / symptoms';
    }
    if (!formData.department_id) {
      errors.department_id = 'Please select a clinical department';
    }
    return errors;
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      showToast('Please fix the highlighted form errors', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await dataService.registerPatient(formData);
      if (soundEnabled) playSuccessChime();
      showToast(`Success! Generated Token ${result.token} in ${departments.find(d => d.department_id === Number(formData.department_id))?.name || 'Department'}`, 'success');
      
      setCurrentPatientToken(result.token);
      setActiveTab('active-token');

      // Reset form
      setFormData({
        name: '',
        age: '',
        gender: 'Male',
        contact_no: '',
        email: '',
        blood_group: 'B+',
        department_id: '1',
        doctor_id: '',
        visit_reason: '',
        priority: 'Normal'
      });
    } catch (err) {
      showToast(err.message || 'Registration failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter available doctors when department changes
  const availableDoctors = doctors.filter(
    d => d.department_id === Number(formData.department_id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-teal-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-white/20 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-xs">
              Module 1 & 2 • Patient Care
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Patient Portal & Live Queue Tracker
          </h1>
          <p className="text-sky-100 text-sm mt-1 max-w-xl">
            Track your digital token in real-time, view your live queue position, and register for consultations without physical paper slips.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl backdrop-blur-md self-start md:self-auto border border-white/20">
          <button
            onClick={() => setActiveTab('active-token')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'active-token' ? 'bg-white text-sky-800 shadow-md' : 'text-white hover:bg-white/10'
            }`}
          >
            Live Token Tracker
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'register' ? 'bg-white text-sky-800 shadow-md' : 'text-white hover:bg-white/10'
            }`}
          >
            + New Check-In
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'history' ? 'bg-white text-sky-800 shadow-md' : 'text-white hover:bg-white/10'
            }`}
          >
            All Tokens ({fullQueue.length})
          </button>
        </div>
      </div>

      {/* TAB 1: LIVE TOKEN TRACKER */}
      {activeTab === 'active-token' && (
        <div className="grid lg:grid-cols-12 gap-6">
          
          {/* Main Token Display Column */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Stepper Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Live Journey Tracker</span>
                <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full">
                  Real-time Status: {activeTokenItem?.status || 'Waiting'}
                </span>
              </div>
              <QueueStepper status={activeTokenItem?.status || 'Waiting'} />
            </div>

            {/* Token Card */}
            {activeTokenItem ? (
              <TokenCard item={activeTokenItem} isLive={true} />
            ) : (
              <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500">
                <Clock className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p>No active token found. Please register or select an existing token.</p>
              </div>
            )}

            {/* In-Consultation Guidance Callout if called */}
            {activeTokenItem?.status === 'In Consultation' && (
              <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h4 className="font-bold text-amber-900 text-sm">Your Token Has Been Called!</h4>
                  <p className="text-xs text-amber-800 mt-1">
                    Please proceed immediately to <strong>{activeTokenItem.room_no}</strong> for consultation with <strong>{activeTokenItem.doctor_name}</strong>.
                  </p>
                </div>
              </div>
            )}

            {activeTokenItem?.status === 'Completed' && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm">Consultation Finished</h4>
                  <p className="text-xs text-emerald-800 mt-1">
                    Your visit is complete. Doctor notes have been recorded. You may proceed to Pharmacy or Billing counters with your digital token.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Token Selector Sidebar for Viva Demo */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 text-sm mb-1">Select Patient Token to Track</h3>
              <p className="text-xs text-slate-500 mb-4">Click any token to inspect its live journey:</p>

              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                {fullQueue.map((item) => {
                  const isSelected = item.token_number === currentPatientToken;
                  return (
                    <div
                      key={item.queue_id}
                      onClick={() => setCurrentPatientToken(item.token_number)}
                      className={`p-3 rounded-2xl border text-xs cursor-pointer transition flex items-center justify-between ${
                        isSelected
                          ? 'border-sky-500 bg-sky-50/70 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-sky-700 text-sm">{item.token_number}</span>
                          <span className={`px-2 py-0.2 rounded text-[10px] font-bold ${
                            item.status === 'In Consultation' ? 'bg-amber-100 text-amber-800' :
                            item.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="font-semibold text-slate-800">{item.patient_name}</p>
                        <p className="text-[11px] text-slate-500">{item.department_name}</p>
                      </div>

                      <div className="text-right">
                        {item.status === 'Waiting' && (
                          <div className="text-[11px] font-bold text-sky-600 bg-sky-100/70 px-2 py-1 rounded-lg">
                            Pos #{item.position}
                          </div>
                        )}
                        <ArrowRight className={`w-4 h-4 ml-auto mt-1 ${isSelected ? 'text-sky-600' : 'text-slate-300'}`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Tips Box */}
            <div className="bg-slate-900 text-slate-300 rounded-3xl p-5 text-xs space-y-2">
              <span className="text-sky-400 font-bold uppercase tracking-wider text-[10px] block">
                Viva Demonstration Note
              </span>
              <p className="text-slate-300 leading-relaxed">
                When a doctor switches to the <strong>Doctor Station</strong> and clicks <em>"Call Next Patient"</em>, the queue position for waiting patients auto-advances!
              </p>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: NEW PATIENT REGISTRATION FORM (Module 1) */}
      {activeTab === 'register' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 max-w-3xl mx-auto">
          <div className="border-b border-slate-100 pb-5 mb-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Module 1 — Patient Digital Registration
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Fulfill patient check-in details to automatically create a medical visit profile and generate an instant digital token.
            </p>
          </div>

          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Patient Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. Anand Murthy"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  formErrors.name ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                }`}
              />
              {formErrors.name && <p className="text-rose-500 text-xs mt-1">{formErrors.name}</p>}
            </div>

            {/* Age, Gender, Blood Group */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Age <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="e.g. 38"
                  min="1"
                  max="125"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                    formErrors.age ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                  }`}
                />
                {formErrors.age && <p className="text-rose-500 text-xs mt-1">{formErrors.age}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Gender <span className="text-rose-500">*</span>
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Blood Group
                </label>
                <select
                  name="blood_group"
                  value={formData.blood_group}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>
            </div>

            {/* Contact & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Contact Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  name="contact_no"
                  value={formData.contact_no}
                  onChange={handleInputChange}
                  placeholder="+91 98765 43210"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                    formErrors.contact_no ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                  }`}
                />
                {formErrors.contact_no && <p className="text-rose-500 text-xs mt-1">{formErrors.contact_no}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="patient@gmail.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Department & Doctor Assignment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Clinical Department <span className="text-rose-500">*</span>
                </label>
                <select
                  name="department_id"
                  value={formData.department_id}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  {departments.map(d => (
                    <option key={d.department_id} value={d.department_id}>
                      {d.name} ({d.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Doctor Preference
                </label>
                <select
                  name="doctor_id"
                  value={formData.doctor_id}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  <option value="">Any Available Doctor in Department</option>
                  {availableDoctors.map(doc => (
                    <option key={doc.doctor_id} value={doc.doctor_id}>
                      {doc.name} ({doc.room_no})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Priority Flag */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Priority Status (Triage Demo)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['Normal', 'Senior Citizen', 'Emergency'].map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, priority: p }))}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border text-center transition ${
                      formData.priority === p
                        ? p === 'Emergency'
                          ? 'bg-rose-500 text-white border-rose-600'
                          : p === 'Senior Citizen'
                          ? 'bg-purple-600 text-white border-purple-700'
                          : 'bg-sky-600 text-white border-sky-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Reason for Visit */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Reason for Visit / Symptoms <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="visit_reason"
                value={formData.visit_reason}
                onChange={handleInputChange}
                rows={3}
                placeholder="Describe current symptoms, duration of illness, or follow-up needs..."
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  formErrors.visit_reason ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                }`}
              />
              {formErrors.visit_reason && <p className="text-rose-500 text-xs mt-1">{formErrors.visit_reason}</p>}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition"
              >
                <PlusCircle className="w-5 h-5" />
                <span>{isSubmitting ? 'Generating Digital Token...' : 'Generate Digital Token & Join Queue'}</span>
              </button>
            </div>

          </form>
        </div>
      )}

      {/* TAB 3: ALL TOKENS & VISIT HISTORY */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">All Registered Patient Visits & Tokens</h3>
              <p className="text-xs text-slate-500 mt-0.5">Centralized record of active and completed tokens in the system.</p>
            </div>
            <span className="text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
              {fullQueue.length} Total Visits
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3.5">Token</th>
                  <th className="px-6 py-3.5">Patient Details</th>
                  <th className="px-6 py-3.5">Department</th>
                  <th className="px-6 py-3.5">Doctor</th>
                  <th className="px-6 py-3.5">Queue Pos</th>
                  <th className="px-6 py-3.5">Est. Wait</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {fullQueue.map((item) => (
                  <tr key={item.queue_id} className="hover:bg-slate-50/60 transition">
                    <td className="px-6 py-4 font-mono font-bold text-sky-700 text-sm">
                      {item.token_number}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{item.patient_name}</div>
                      <div className="text-[11px] text-slate-400">{item.patient_age} yrs • {item.patient_gender} • {item.patient_contact}</div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {item.department_name}
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {item.doctor_name || 'Assigned on arrival'}
                    </td>
                    <td className="px-6 py-4">
                      {item.status === 'Waiting' ? (
                        <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                          #{item.position}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {item.status === 'Waiting' ? `${item.est_wait_time} mins` : '—'}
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
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setCurrentPatientToken(item.token_number);
                          setActiveTab('active-token');
                        }}
                        className="text-xs text-sky-600 hover:text-sky-800 font-semibold"
                      >
                        Track Live →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
