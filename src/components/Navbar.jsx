import React, { useState } from 'react';
import { Activity, Bell, User, Volume2, VolumeX, RefreshCw, LogOut, ChevronDown, CheckCircle, Shield, Stethoscope, UserCheck } from 'lucide-react';
import { dataService } from '../services/dataService';

export function Navbar({ currentRole, setCurrentRole, activeView, setActiveView, soundEnabled, setSoundEnabled, showToast }) {
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const notifications = dataService.getNotifications();
  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleMarkAllRead = () => {
    dataService.markAllNotificationsRead();
    setShowNotifMenu(false);
    showToast('All notifications marked as read', 'info');
  };

  const handleResetData = () => {
    if (window.confirm('Reset all queues and tokens back to initial demo state?')) {
      dataService.resetDemoData();
      showToast('System demo data reset successfully', 'success');
    }
  };

  const getRoleBadge = () => {
    if (currentRole === 'patient') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200">
          <User className="w-3.5 h-3.5" /> Patient Portal
        </span>
      );
    }
    if (currentRole === 'doctor') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-100 text-teal-800 border border-teal-200">
          <Stethoscope className="w-3.5 h-3.5" /> Doctor Station
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 border border-indigo-200">
        <Shield className="w-3.5 h-3.5" /> Admin Control
      </span>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveView('landing')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
            <Activity className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-slate-900">
                Smart<span className="text-sky-600">Flow</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-100">
                HICET CSE
              </span>
            </div>
            <p className="text-[11px] text-slate-500 -mt-0.5 hidden sm:block">Smart Hospital Patient Flow System</p>
          </div>
        </div>

        {/* Center Navigation Links for Demo */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/60 text-xs font-medium text-slate-600">
          <button
            onClick={() => setActiveView('landing')}
            className={`px-3 py-1.5 rounded-lg transition ${activeView === 'landing' ? 'bg-white text-sky-700 shadow-xs font-semibold' : 'hover:text-slate-900'}`}
          >
            Overview
          </button>
          <button
            onClick={() => { setCurrentRole('patient'); setActiveView('dashboard'); }}
            className={`px-3 py-1.5 rounded-lg transition ${currentRole === 'patient' && activeView === 'dashboard' ? 'bg-white text-sky-700 shadow-xs font-semibold' : 'hover:text-slate-900'}`}
          >
            Patient
          </button>
          <button
            onClick={() => { setCurrentRole('doctor'); setActiveView('dashboard'); }}
            className={`px-3 py-1.5 rounded-lg transition ${currentRole === 'doctor' && activeView === 'dashboard' ? 'bg-white text-teal-700 shadow-xs font-semibold' : 'hover:text-slate-900'}`}
          >
            Doctor
          </button>
          <button
            onClick={() => { setCurrentRole('admin'); setActiveView('dashboard'); }}
            className={`px-3 py-1.5 rounded-lg transition ${currentRole === 'admin' && activeView === 'dashboard' ? 'bg-white text-indigo-700 shadow-xs font-semibold' : 'hover:text-slate-900'}`}
          >
            Admin
          </button>
          <button
            onClick={() => setActiveView('architecture')}
            className={`px-3 py-1.5 rounded-lg transition ${activeView === 'architecture' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'}`}
          >
            Architecture & DB
          </button>
          <button
            onClick={() => setActiveView('roadmap')}
            className={`px-3 py-1.5 rounded-lg transition ${activeView === 'roadmap' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'}`}
          >
            Future Work
          </button>
        </nav>

        {/* Right Action Icons & Controls */}
        <div className="flex items-center gap-3">
          
          {/* Audio toggle button */}
          <button
            title={soundEnabled ? 'Mute announcement chimes' : 'Enable announcement chimes'}
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg text-slate-500 hover:text-slate-900 transition ${soundEnabled ? 'bg-sky-50 text-sky-700' : 'bg-slate-100'}`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-sky-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          {/* In-App Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="relative p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification popup */}
            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-slate-800">Hospital Live Alerts</span>
                    {unreadCount > 0 && (
                      <span className="text-xs bg-sky-100 text-sky-700 font-bold px-2 py-0.5 rounded-full">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      className="text-xs text-sky-600 hover:underline font-medium"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto mt-2">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">No notifications yet.</p>
                  ) : (
                    notifications.slice(0, 6).map(n => (
                      <div key={n.notification_id} className={`py-2.5 px-1 text-xs flex gap-2.5 ${n.is_read ? 'opacity-70' : 'bg-sky-50/40 rounded-lg'}`}>
                        <div className="mt-0.5">
                          {n.type === 'doctor_call' ? (
                            <span className="w-2 h-2 rounded-full bg-amber-500 block"></span>
                          ) : n.type === 'completion' ? (
                            <span className="w-2 h-2 rounded-full bg-emerald-500 block"></span>
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-sky-500 block"></span>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-slate-800 leading-snug">{n.message}</p>
                          <span className="text-[10px] text-slate-400 mt-1 block">
                            {new Date(n.sent_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Reset Demo Data button */}
          <button
            onClick={handleResetData}
            title="Reset to fresh demo state for viva testing"
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </button>

          {/* Role selector dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white transition shadow-2xs"
            >
              {getRoleBadge()}
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 text-xs">
                <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Switch Demo Role
                </div>
                <button
                  onClick={() => { setCurrentRole('patient'); setActiveView('dashboard'); setShowRoleMenu(false); }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-50 transition ${currentRole === 'patient' ? 'text-sky-700 font-semibold bg-sky-50/50' : 'text-slate-700'}`}
                >
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4 text-sky-600" /> Patient View
                  </span>
                  {currentRole === 'patient' && <CheckCircle className="w-3.5 h-3.5 text-sky-600" />}
                </button>
                <button
                  onClick={() => { setCurrentRole('doctor'); setActiveView('dashboard'); setShowRoleMenu(false); }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-50 transition ${currentRole === 'doctor' ? 'text-teal-700 font-semibold bg-teal-50/50' : 'text-slate-700'}`}
                >
                  <span className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-teal-600" /> Doctor View
                  </span>
                  {currentRole === 'doctor' && <CheckCircle className="w-3.5 h-3.5 text-teal-600" />}
                </button>
                <button
                  onClick={() => { setCurrentRole('admin'); setActiveView('dashboard'); setShowRoleMenu(false); }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-50 transition ${currentRole === 'admin' ? 'text-indigo-700 font-semibold bg-indigo-50/50' : 'text-slate-700'}`}
                >
                  <span className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-indigo-600" /> Administrator View
                  </span>
                  {currentRole === 'admin' && <CheckCircle className="w-3.5 h-3.5 text-indigo-600" />}
                </button>
                <div className="my-1 border-t border-slate-100"></div>
                <button
                  onClick={() => { setActiveView('login'); setShowRoleMenu(false); }}
                  className="w-full text-left px-3 py-2 text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-medium"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
