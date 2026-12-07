import React, { useState } from 'react';
import { Activity, User, Stethoscope, Shield, Lock, Mail, Eye, EyeOff, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export function LoginPage({ onLoginSuccess }) {
  const [selectedRole, setSelectedRole] = useState('patient');
  const [email, setEmail] = useState('patient@smartflow.hospital');
  const [password, setPassword] = useState('smartflow123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const demoAccounts = {
    patient: {
      email: 'ramesh.k@gmail.com',
      name: 'R. Ramesh Kumar',
      role: 'patient',
      info: 'Access live token tracking (SF-101), appointments, and digital registration.'
    },
    doctor: {
      email: 'dr.karthikeyan@smartflow.hospital',
      name: 'Dr. R. Karthikeyan (Cardiology)',
      role: 'doctor',
      info: 'Call next waiting patients, conduct consultations, and enter clinical notes.'
    },
    admin: {
      email: 'admin@smartflow.hospital',
      name: 'Hospital Chief Administrator',
      role: 'admin',
      info: 'Full hospital visibility, queue management, department analytics, and CSV exports.'
    }
  };

  const handleRoleSelect = (roleKey) => {
    setSelectedRole(roleKey);
    setEmail(demoAccounts[roleKey].email);
    setPassword('smartflow123');
    setError('');
  };

  const handleManualLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide your email address and password');
      return;
    }
    if (password.length < 4) {
      setError('Password must contain at least 4 characters');
      return;
    }
    onLoginSuccess(selectedRole);
  };

  const handleOneClickDemo = (roleKey) => {
    setSelectedRole(roleKey);
    onLoginSuccess(roleKey);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      {/* College Info Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 mx-auto flex items-center justify-center text-white shadow-lg shadow-sky-500/20 mb-3">
          <Activity className="w-7 h-7 stroke-[2.5]" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Smart<span className="text-sky-600">Flow</span> Portal
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Department of CSE — Hindusthan College of Engineering and Technology
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl shadow-slate-200/60 rounded-3xl border border-slate-200">
          
          {/* Role Selection Tabs */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Select Your Access Role
            </label>
            <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200/60">
              <button
                type="button"
                onClick={() => handleRoleSelect('patient')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition ${
                  selectedRole === 'patient'
                    ? 'bg-white text-sky-700 shadow-sm border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="w-4 h-4 text-sky-600" />
                <span>Patient</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect('doctor')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition ${
                  selectedRole === 'doctor'
                    ? 'bg-white text-teal-700 shadow-sm border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Stethoscope className="w-4 h-4 text-teal-600" />
                <span>Doctor</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect('admin')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition ${
                  selectedRole === 'admin'
                    ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Shield className="w-4 h-4 text-indigo-600" />
                <span>Admin</span>
              </button>
            </div>
          </div>

          {/* Role Explanatory Callout */}
          <div className="bg-sky-50/60 rounded-2xl p-4 border border-sky-100 mb-6 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
            <div className="text-xs text-sky-950">
              <span className="font-bold">{demoAccounts[selectedRole].name}:</span>
              <p className="mt-0.5 text-sky-800">{demoAccounts[selectedRole].info}</p>
            </div>
          </div>

          {/* Fast 1-Click Login for Examination Demo */}
          <div className="mb-6">
            <button
              type="button"
              onClick={() => handleOneClickDemo(selectedRole)}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition"
            >
              <span>Instant Login as {selectedRole.toUpperCase()}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="block text-[11px] text-center text-slate-400 mt-2">
              (One-click shortcut designed for fast viva demonstration)
            </span>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-400 font-semibold">Or Sign In Manually</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleManualLogin} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email / Hospital ID</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm text-slate-800"
                  placeholder="name@hospital.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm text-slate-800"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs tracking-wide uppercase transition shadow"
            >
              Authenticate Credentials
            </button>
          </form>

          {/* Prototype Simulated Auth Disclaimer */}
          <div className="mt-6 pt-4 border-t border-slate-100 text-center text-[11px] text-slate-400">
            🔒 Simulated Role-Based Auth for Academic Mini-Project Demonstration
          </div>

        </div>
      </div>
    </div>
  );
}
