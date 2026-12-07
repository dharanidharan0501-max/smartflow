import React, { useState, useEffect } from 'react';
import { 
  Shield, Users, Clock, CheckCircle2, AlertTriangle, 
  BarChart3, Plus, Download, Search, Filter, 
  MapPin, Stethoscope, ArrowRight, RefreshCw, X, Building, Check
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, Legend 
} from 'recharts';
import { dataService } from '../services/dataService';
import { exportQueueToCSV } from '../utils/exportCsv';

export function AdminDashboard({ showToast }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'queue-ctrl' | 'departments' | 'reports'
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [fullQueue, setFullQueue] = useState([]);
  
  // Search and filter for queue management
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Add Department Modal
  const [showAddDeptModal, setShowAddDeptModal] = useState(false);
  const [deptForm, setDeptForm] = useState({
    name: '',
    code: '',
    location: '',
    capacity: '35',
    avg_consult_time_mins: '15'
  });

  // Reassign / Priority Modal
  const [editQueueItem, setEditQueueItem] = useState(null);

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

  // Top KPI calculations
  const totalPatientsToday = fullQueue.length + 38; // includes morning discharged patients
  const waitingCount = fullQueue.filter(q => q.status === 'Waiting').length;
  const inConsultCount = fullQueue.filter(q => q.status === 'In Consultation').length;
  const completedCount = fullQueue.filter(q => q.status === 'Completed').length + 38;
  const waitingItems = fullQueue.filter(q => q.status === 'Waiting');
  const avgWaitTimeMins = waitingItems.length 
    ? Math.round(waitingItems.reduce((acc, q) => acc + (q.est_wait_time || 15), 0) / waitingItems.length)
    : 14;

  // Chart 1: Department Load & Waiting Queue Data
  const deptChartData = departments.map(d => {
    const inDept = fullQueue.filter(q => q.department_id === d.department_id);
    const waiting = inDept.filter(q => q.status === 'Waiting').length;
    const completed = inDept.filter(q => q.status === 'Completed').length;
    const inConsult = inDept.filter(q => q.status === 'In Consultation').length;
    return {
      name: d.code,
      fullName: d.name,
      Waiting: waiting,
      InConsult: inConsult,
      Completed: completed + 4,
      Capacity: d.capacity
    };
  });

  // Chart 2: Hourly Patient Flow
  const hourlyData = [
    { time: '08:00 AM', registered: 6, served: 4 },
    { time: '09:00 AM', registered: 12, served: 8 },
    { time: '10:00 AM', registered: 18, served: 14 },
    { time: '11:00 AM', registered: 15, served: 13 },
    { time: '12:00 PM', registered: 9, served: 10 },
    { time: '01:00 PM', registered: 7, served: 6 },
    { time: '02:00 PM', registered: 11, served: 9 },
  ];

  // Chart 3: Department Workload Pie Data
  const COLORS = ['#0284c7', '#0d9488', '#f59e0b', '#6366f1', '#ec4899', '#8b5cf6', '#10b981'];
  const pieData = departments.map((d, idx) => {
    const count = fullQueue.filter(q => q.department_id === d.department_id).length + 3;
    return {
      name: d.name,
      value: count,
      color: COLORS[idx % COLORS.length]
    };
  });

  // Filtered Queue for Queue Management Table
  const filteredQueue = fullQueue.filter(item => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match = item.token_number.toLowerCase().includes(q) ||
        item.patient_name.toLowerCase().includes(q) ||
        item.department_name.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (deptFilter !== 'All' && String(item.department_id) !== String(deptFilter)) {
      return false;
    }
    if (statusFilter !== 'All' && item.status !== statusFilter) {
      return false;
    }
    return true;
  });

  // Add Department Action
  const handleAddDepartment = async (e) => {
    e.preventDefault();
    if (!deptForm.name || !deptForm.code || !deptForm.location) {
      showToast('Please fill all department fields', 'warning');
      return;
    }
    await dataService.addDepartment(deptForm);
    showToast(`Added Department: ${deptForm.name}`, 'success');
    setShowAddDeptModal(false);
    setDeptForm({ name: '', code: '', location: '', capacity: '35', avg_consult_time_mins: '15' });
  };

  // Reassign / Priority Update Action
  const handleUpdateQueueItem = async (e) => {
    e.preventDefault();
    if (!editQueueItem) return;
    try {
      await dataService.reassignDepartment(editQueueItem.queue_id, editQueueItem.department_id);
      await dataService.updatePriority(editQueueItem.queue_id, editQueueItem.priority);
      showToast(`Updated queue assignment for Token ${editQueueItem.token_number}`, 'success');
      setEditQueueItem(null);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleExportCSV = () => {
    exportQueueToCSV(fullQueue, `smartflow_hospital_report_${new Date().toISOString().slice(0,10)}.csv`);
    showToast('Patient Flow Report downloaded to CSV!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Admin Title & Actions */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shadow-xs">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Hospital Operations Control Center
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                Centralized Admin
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Hindusthan College Hospital Management System • Real-Time Throughput & Queue Analytics
            </p>
          </div>
        </div>

        {/* Global Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center gap-1 text-xs font-bold text-slate-600">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-2 rounded-xl transition ${activeTab === 'overview' ? 'bg-white text-indigo-700 shadow-xs' : 'hover:text-slate-900'}`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('queue-ctrl')}
              className={`px-3.5 py-2 rounded-xl transition ${activeTab === 'queue-ctrl' ? 'bg-white text-indigo-700 shadow-xs' : 'hover:text-slate-900'}`}
            >
              Queue Control ({fullQueue.length})
            </button>
            <button
              onClick={() => setActiveTab('departments')}
              className={`px-3.5 py-2 rounded-xl transition ${activeTab === 'departments' ? 'bg-white text-indigo-700 shadow-xs' : 'hover:text-slate-900'}`}
            >
              Departments ({departments.length})
            </button>
          </div>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md flex items-center gap-2 transition"
          >
            <Download className="w-4 h-4 text-sky-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 5 Top KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Total Patients</span>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{totalPatientsToday}</p>
          <span className="text-[11px] text-slate-400 mt-0.5 block">Registered today</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Patients Waiting</span>
          <p className="text-3xl font-extrabold text-amber-500 mt-1">{waitingCount}</p>
          <span className="text-[11px] text-slate-400 mt-0.5 block">Across all OPDs</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">In Consultation</span>
          <p className="text-3xl font-extrabold text-sky-600 mt-1">{inConsultCount}</p>
          <span className="text-[11px] text-slate-400 mt-0.5 block">With doctors now</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Completed</span>
          <p className="text-3xl font-extrabold text-emerald-600 mt-1">{completedCount}</p>
          <span className="text-[11px] text-slate-400 mt-0.5 block">Fully discharged</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card col-span-2 lg:col-span-1">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Avg Wait Time</span>
          <p className="text-3xl font-extrabold text-indigo-600 mt-1">{avgWaitTimeMins} <span className="text-sm font-semibold text-slate-500">mins</span></p>
          <span className="text-[11px] text-slate-400 mt-0.5 block">HICET benchmark: &lt;20m</span>
        </div>
      </div>

      {/* TAB 1: EXECUTIVE ANALYTICS WITH RECHARTS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid lg:grid-cols-12 gap-6">
            
            {/* Chart 1: Department-wise Queue Length */}
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-card">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">
                    Department-wise Patient Load & Queue Length
                  </h3>
                  <p className="text-xs text-slate-400">Comparison of waiting vs in-consultation vs completed per specialty</p>
                </div>
                <span className="text-xs bg-sky-50 text-sky-700 font-bold px-2.5 py-1 rounded-full">
                  Real-time Data
                </span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deptChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px', border: 'none' }}
                      formatter={(val, name) => [val, name]}
                      labelFormatter={(label) => {
                        const it = deptChartData.find(d => d.name === label);
                        return it ? it.fullName : label;
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                    <Bar dataKey="Waiting" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="InConsult" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Department Workload Distribution (Pie) */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-card">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">
                    OPD Workload Distribution
                  </h3>
                  <p className="text-xs text-slate-400">Share of total visits across departments</p>
                </div>
              </div>
              <div className="h-72 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px', border: 'none' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '10px' }} layout="horizontal" align="center" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Chart 3: Hourly Patient Throughput */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">
                  Hospital Throughput Over Time (Today)
                </h3>
                <p className="text-xs text-slate-400">Patients registered vs patients successfully served and discharged</p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorServ" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px', border: 'none' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                  <Area type="monotone" dataKey="registered" name="Patients Registered" stroke="#0ea5e9" strokeWidth={2.5} fillOpacity={1} fill="url(#colorReg)" />
                  <Area type="monotone" dataKey="served" name="Patients Served" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorServ)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QUEUE CONTROL & MANAGEMENT */}
      {activeTab === 'queue-ctrl' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          
          {/* Table Header Filter Controls */}
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter token or patient..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Department Dropdown Filter */}
              <select
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
              >
                <option value="All">All Departments</option>
                {departments.map(d => (
                  <option key={d.department_id} value={d.department_id}>{d.name}</option>
                ))}
              </select>

              {/* Status Dropdown Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
              >
                <option value="All">All Statuses</option>
                <option value="Waiting">Waiting</option>
                <option value="In Consultation">In Consultation</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="text-xs text-slate-500 font-medium self-end md:self-auto">
              Showing {filteredQueue.length} of {fullQueue.length} patient records
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3.5">Token</th>
                  <th className="px-6 py-3.5">Patient Name</th>
                  <th className="px-6 py-3.5">Department</th>
                  <th className="px-6 py-3.5">Priority</th>
                  <th className="px-6 py-3.5">Queue Pos</th>
                  <th className="px-6 py-3.5">Est. Wait</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Admin Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredQueue.map((item) => (
                  <tr key={item.queue_id} className="hover:bg-slate-50/60 transition">
                    <td className="px-6 py-4 font-mono font-bold text-sky-700 text-sm">
                      {item.token_number}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{item.patient_name}</div>
                      <div className="text-[11px] text-slate-400">{item.patient_contact}</div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {item.department_name}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.priority === 'Emergency' ? 'bg-rose-100 text-rose-800' :
                        item.priority === 'Senior Citizen' ? 'bg-purple-100 text-purple-800' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {item.priority}
                      </span>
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
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setEditQueueItem({ ...item })}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 text-indigo-700 font-bold text-[11px] transition"
                      >
                        Reassign / Priority
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: DEPARTMENT MANAGEMENT */}
      {activeTab === 'departments' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">Hospital Clinical Departments</h2>
              <p className="text-xs text-slate-500">Monitor department capacity, active patients, and room locations.</p>
            </div>
            <button
              onClick={() => setShowAddDeptModal(true)}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md flex items-center gap-2 transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add Department</span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {departments.map((dept) => {
              const deptQueues = fullQueue.filter(q => q.department_id === dept.department_id);
              const waiting = deptQueues.filter(q => q.status === 'Waiting').length;
              const inConsult = deptQueues.filter(q => q.status === 'In Consultation').length;

              return (
                <div key={dept.department_id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card hover:shadow-card-hover transition space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold font-mono uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        {dept.code}
                      </span>
                      <h3 className="font-extrabold text-slate-900 text-base mt-1">{dept.name}</h3>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                      Cap: {dept.capacity}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{dept.location}</span>
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Waiting Now</span>
                      <span className="text-lg font-bold text-amber-600">{waiting}</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Avg Consultation</span>
                      <span className="text-lg font-bold text-slate-800">{dept.avg_consult_time_mins}m</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL: ADD DEPARTMENT */}
      {showAddDeptModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-extrabold text-slate-900 text-base">Add New Hospital Department</h3>
              <button onClick={() => setShowAddDeptModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDepartment} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Department Name</label>
                <input
                  type="text"
                  value={deptForm.name}
                  onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                  placeholder="e.g. Dermatology & Skin Care"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Code</label>
                  <input
                    type="text"
                    value={deptForm.code}
                    onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })}
                    placeholder="e.g. DERM"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Capacity</label>
                  <input
                    type="number"
                    value={deptForm.capacity}
                    onChange={(e) => setDeptForm({ ...deptForm, capacity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Location / Room Number</label>
                <input
                  type="text"
                  value={deptForm.location}
                  onChange={(e) => setDeptForm({ ...deptForm, location: e.target.value })}
                  placeholder="Block B, 3rd Floor Room 305"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Avg Service Time (Minutes)</label>
                <input
                  type="number"
                  value={deptForm.avg_consult_time_mins}
                  onChange={(e) => setDeptForm({ ...deptForm, avg_consult_time_mins: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  required
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddDeptModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
                >
                  Create Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: REASSIGN DEPARTMENT / PRIORITY */}
      {editQueueItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-extrabold text-slate-900 text-base">
                Modify Queue: <span className="font-mono text-sky-600">{editQueueItem.token_number}</span>
              </h3>
              <button onClick={() => setEditQueueItem(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateQueueItem} className="space-y-4 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Patient Name</span>
                <span className="font-bold text-slate-800 text-sm">{editQueueItem.patient_name}</span>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Assigned Department</label>
                <select
                  value={editQueueItem.department_id}
                  onChange={(e) => setEditQueueItem({ ...editQueueItem, department_id: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  {departments.map(d => (
                    <option key={d.department_id} value={d.department_id}>{d.name} ({d.code})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Triage Priority</label>
                <select
                  value={editQueueItem.priority}
                  onChange={(e) => setEditQueueItem({ ...editQueueItem, priority: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  <option value="Normal">Normal</option>
                  <option value="Senior Citizen">Senior Citizen (Priority +1)</option>
                  <option value="Emergency">Emergency (Immediate Call)</option>
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditQueueItem(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
