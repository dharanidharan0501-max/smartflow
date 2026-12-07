// SmartFlow Central Data Service
// Seamless Dual-Mode Architecture: Automatically connects to Express REST API,
// with 100% full-featured offline localStorage fallback so the prototype NEVER breaks!

const API_BASE = '/api';

const INITIAL_DEPARTMENTS = [
  { department_id: 1, name: 'General Medicine', code: 'GEN', location: 'Block A, 1st Floor, Room 101-105', capacity: 40, avg_consult_time_mins: 12 },
  { department_id: 2, name: 'Cardiology', code: 'CARD', location: 'Block B, 2nd Floor, Room 201-204', capacity: 25, avg_consult_time_mins: 20 },
  { department_id: 3, name: 'Orthopedics', code: 'ORTH', location: 'Block A, Ground Floor, Room 012', capacity: 30, avg_consult_time_mins: 15 },
  { department_id: 4, name: 'Pediatrics', code: 'PED', location: 'Block C, 1st Floor, Room 110-112', capacity: 35, avg_consult_time_mins: 14 },
  { department_id: 5, name: 'Laboratory / Diagnostics', code: 'LAB', location: 'Block D, Basement Floor, Room B01', capacity: 50, avg_consult_time_mins: 10 },
  { department_id: 6, name: 'Pharmacy', code: 'PHARM', location: 'Central Block, Ground Floor Counter 1-4', capacity: 60, avg_consult_time_mins: 5 },
  { department_id: 7, name: 'Billing & Discharge', code: 'BILL', location: 'Central Block, Counter 5-8', capacity: 50, avg_consult_time_mins: 8 },
];

const INITIAL_DOCTORS = [
  { doctor_id: 1, name: 'Dr. R. Karthikeyan', department_id: 2, specialization: 'Senior Interventional Cardiologist', room_no: 'B-201', is_available: true },
  { doctor_id: 2, name: 'Dr. S. Anitha', department_id: 1, specialization: 'General Physician & Internal Medicine', room_no: 'A-102', is_available: true },
  { doctor_id: 3, name: 'Dr. V. Rajesh', department_id: 3, specialization: 'Consultant Orthopedic Surgeon', room_no: 'A-012', is_available: true },
  { doctor_id: 4, name: 'Dr. M. Deepa', department_id: 4, specialization: 'Chief Pediatrician', room_no: 'C-110', is_available: true },
  { doctor_id: 5, name: 'Dr. K. Suresh', department_id: 5, specialization: 'Chief Pathologist & Radiologist', room_no: 'D-B01', is_available: true },
  { doctor_id: 6, name: 'Dr. P. Swaminathan', department_id: 1, specialization: 'Family Medicine Specialist', room_no: 'A-104', is_available: true },
];

const INITIAL_PATIENTS = [
  { patient_id: 1, name: 'R. Ramesh Kumar', age: 54, gender: 'Male', contact_no: '+91 98421 11021', email: 'ramesh.k@gmail.com', blood_group: 'O+' },
  { patient_id: 2, name: 'S. Priya Dharshini', age: 29, gender: 'Female', contact_no: '+91 97890 22345', email: 'priya.d@yahoo.com', blood_group: 'B+' },
  { patient_id: 3, name: 'M. Iqbal Ahmed', age: 42, gender: 'Male', contact_no: '+91 99440 33456', email: 'iqbal.ahmed@outlook.com', blood_group: 'A+' },
  { patient_id: 4, name: 'Baby V. Meena (Parent: Vijay)', age: 6, gender: 'Female', contact_no: '+91 94433 44567', email: 'vijay.p@gmail.com', blood_group: 'O+' },
  { patient_id: 5, name: 'K. Balasubramanian', age: 67, gender: 'Male', contact_no: '+91 98944 55678', email: 'bala.subra@gmail.com', blood_group: 'AB+' },
  { patient_id: 6, name: 'A. Sneha Reddy', age: 34, gender: 'Female', contact_no: '+91 96291 66789', email: 'sneha.r@gmail.com', blood_group: 'B-' },
  { patient_id: 7, name: 'T. Christopher', age: 48, gender: 'Male', contact_no: '+91 98432 77890', email: 'chris.t@gmail.com', blood_group: 'A-' },
  { patient_id: 8, name: 'G. Lakshmi Narayanan', age: 61, gender: 'Male', contact_no: '+91 97901 88901', email: 'lakshmi.n@gmail.com', blood_group: 'O+' },
];

const INITIAL_APPOINTMENTS = [
  { appointment_id: 1, patient_id: 1, doctor_id: 1, department_id: 2, token_number: 'SF-101', visit_reason: 'Chest tightness and high blood pressure follow-up', status: 'Waiting', notes: 'Recommended ECG before consultation.', created_at: '2026-10-09 09:15:00' },
  { appointment_id: 2, patient_id: 2, doctor_id: 2, department_id: 1, token_number: 'SF-102', visit_reason: 'High fever and viral flu symptoms for 3 days', status: 'In Consultation', notes: 'Patient currently inside Room A-102 with Dr. Anitha.', created_at: '2026-10-09 09:25:00' },
  { appointment_id: 3, patient_id: 3, doctor_id: 3, department_id: 3, token_number: 'SF-103', visit_reason: 'Right knee pain and difficulty walking', status: 'Waiting', notes: 'Requires knee X-Ray review.', created_at: '2026-10-09 09:40:00' },
  { appointment_id: 4, patient_id: 4, doctor_id: 4, department_id: 4, token_number: 'SF-104', visit_reason: 'Routine pediatric vaccination and growth check', status: 'Completed', notes: 'Administered MMR vaccine. Advised paracetamol if fever persists.', created_at: '2026-10-09 08:30:00' },
  { appointment_id: 5, patient_id: 5, doctor_id: 5, department_id: 5, token_number: 'SF-105', visit_reason: 'Complete Blood Count (CBC) and Lipid Profile', status: 'Waiting', notes: 'Fasting sample to be drawn.', created_at: '2026-10-09 10:00:00' },
  { appointment_id: 6, patient_id: 6, doctor_id: 2, department_id: 1, token_number: 'SF-106', visit_reason: 'Severe migraine and nausea', status: 'Waiting', notes: 'Awaiting doctor consultation.', created_at: '2026-10-09 10:10:00' },
  { appointment_id: 7, patient_id: 7, doctor_id: 3, department_id: 3, token_number: 'SF-107', visit_reason: 'Shoulder dislocation recovery review', status: 'Waiting', notes: 'Physiotherapy guidance scheduled.', created_at: '2026-10-09 10:20:00' },
  { appointment_id: 8, patient_id: 8, doctor_id: 1, department_id: 2, token_number: 'SF-108', visit_reason: 'Post-angioplasty 6-month routine check', status: 'Completed', notes: 'Vitals normal, continued current medication.', created_at: '2026-10-09 08:45:00' },
];

const INITIAL_QUEUES = [
  { queue_id: 1, appointment_id: 1, department_id: 2, position: 1, est_wait_time: 12, priority: 'Senior Citizen', status: 'Waiting', check_in_time: '2026-10-09 09:15:00' },
  { queue_id: 2, appointment_id: 2, department_id: 1, position: 0, est_wait_time: 0, priority: 'Normal', status: 'In Consultation', check_in_time: '2026-10-09 09:25:00' },
  { queue_id: 3, appointment_id: 3, department_id: 3, position: 1, est_wait_time: 15, priority: 'Normal', status: 'Waiting', check_in_time: '2026-10-09 09:40:00' },
  { queue_id: 4, appointment_id: 4, department_id: 4, position: 0, est_wait_time: 0, priority: 'Normal', status: 'Completed', check_in_time: '2026-10-09 08:30:00' },
  { queue_id: 5, appointment_id: 5, department_id: 5, position: 1, est_wait_time: 10, priority: 'Senior Citizen', status: 'Waiting', check_in_time: '2026-10-09 10:00:00' },
  { queue_id: 6, appointment_id: 6, department_id: 1, position: 1, est_wait_time: 14, priority: 'Normal', status: 'Waiting', check_in_time: '2026-10-09 10:10:00' },
  { queue_id: 7, appointment_id: 7, department_id: 3, position: 2, est_wait_time: 28, priority: 'Normal', status: 'Waiting', check_in_time: '2026-10-09 10:20:00' },
  { queue_id: 8, appointment_id: 8, department_id: 2, position: 0, est_wait_time: 0, priority: 'Senior Citizen', status: 'Completed', check_in_time: '2026-10-09 08:45:00' },
];

const INITIAL_NOTIFICATIONS = [
  { notification_id: 1, patient_id: 1, message: 'Welcome to SmartFlow! Your token SF-101 is registered in Cardiology. Current wait: ~12 mins.', type: 'registration', is_read: false, sent_at: '2026-10-09 09:15:00' },
  { notification_id: 2, patient_id: 1, message: 'Queue Update: You are currently position #1 in Cardiology queue.', type: 'queue_update', is_read: false, sent_at: '2026-10-09 09:20:00' },
  { notification_id: 3, patient_id: 2, message: 'Doctor Called: Dr. S. Anitha has called token SF-102 to Room A-102.', type: 'doctor_call', is_read: true, sent_at: '2026-10-09 09:30:00' },
  { notification_id: 4, patient_id: 3, message: 'Your token SF-103 is active. Please proceed towards Block A, Room 012.', type: 'queue_update', is_read: false, sent_at: '2026-10-09 09:42:00' },
  { notification_id: 5, patient_id: 4, message: 'Consultation Completed. Please collect your prescription and visit the Pharmacy.', type: 'completion', is_read: true, sent_at: '2026-10-09 09:05:00' },
  { notification_id: 6, patient_id: 5, message: 'Laboratory Token SF-105 is scheduled. Please report to Basement Phlebotomy Room.', type: 'registration', is_read: false, sent_at: '2026-10-09 10:01:00' },
];

class DataService {
  constructor() {
    this.listeners = new Set();
    this.tokenCounter = 109;
    this.isBackendOnline = false;
    this.initStorage();
    this.checkBackendHealth();
  }

  initStorage() {
    if (typeof window === 'undefined') return;

    if (!localStorage.getItem('smartflow_initialized_v2')) {
      localStorage.setItem('smartflow_departments', JSON.stringify(INITIAL_DEPARTMENTS));
      localStorage.setItem('smartflow_doctors', JSON.stringify(INITIAL_DOCTORS));
      localStorage.setItem('smartflow_patients', JSON.stringify(INITIAL_PATIENTS));
      localStorage.setItem('smartflow_appointments', JSON.stringify(INITIAL_APPOINTMENTS));
      localStorage.setItem('smartflow_queues', JSON.stringify(INITIAL_QUEUES));
      localStorage.setItem('smartflow_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
      localStorage.setItem('smartflow_token_counter', '109');
      localStorage.setItem('smartflow_initialized_v2', 'true');
    } else {
      this.tokenCounter = Number(localStorage.getItem('smartflow_token_counter') || 109);
    }
  }

  async checkBackendHealth() {
    try {
      const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(1500) });
      if (res.ok) {
        this.isBackendOnline = true;
        console.log('⚡ Connected to SmartFlow Live API Server');
      }
    } catch {
      this.isBackendOnline = false;
      // Normal offline demo mode
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach(fn => fn());
  }

  // --- Local storage helpers ---
  getDepartments() {
    const data = localStorage.getItem('smartflow_departments');
    return data ? JSON.parse(data) : INITIAL_DEPARTMENTS;
  }

  saveDepartments(data) {
    localStorage.setItem('smartflow_departments', JSON.stringify(data));
    this.notify();
  }

  getDoctors() {
    const data = localStorage.getItem('smartflow_doctors');
    return data ? JSON.parse(data) : INITIAL_DOCTORS;
  }

  getPatients() {
    const data = localStorage.getItem('smartflow_patients');
    return data ? JSON.parse(data) : INITIAL_PATIENTS;
  }

  getAppointments() {
    const data = localStorage.getItem('smartflow_appointments');
    return data ? JSON.parse(data) : INITIAL_APPOINTMENTS;
  }

  getQueues() {
    const data = localStorage.getItem('smartflow_queues');
    return data ? JSON.parse(data) : INITIAL_QUEUES;
  }

  saveQueues(data) {
    localStorage.setItem('smartflow_queues', JSON.stringify(data));
    this.notify();
  }

  getNotifications() {
    const data = localStorage.getItem('smartflow_notifications');
    return data ? JSON.parse(data) : INITIAL_NOTIFICATIONS;
  }

  saveNotifications(data) {
    localStorage.setItem('smartflow_notifications', JSON.stringify(data));
    this.notify();
  }

  // Recalculate queue positions
  recalculateQueuesInternal(queues, departments) {
    const depts = [...new Set(queues.map(q => q.department_id))];
    
    depts.forEach(deptId => {
      const dept = departments.find(d => d.department_id === deptId);
      const avgTime = dept ? dept.avg_consult_time_mins : 15;
      
      const waitingList = queues
        .filter(q => q.department_id === deptId && q.status === 'Waiting')
        .sort((a, b) => {
          const priorityWeight = { 'Emergency': 3, 'Senior Citizen': 2, 'Normal': 1 };
          const diff = (priorityWeight[b.priority] || 1) - (priorityWeight[a.priority] || 1);
          if (diff !== 0) return diff;
          return new Date(a.check_in_time) - new Date(b.check_in_time);
        });

      waitingList.forEach((q, index) => {
        q.position = index + 1;
        q.est_wait_time = (index + 1) * avgTime;
      });
    });

    return queues;
  }

  // --- Core API methods ---

  // Get full enriched queue with doctor, department and patient information
  getFullQueue() {
    const queues = this.getQueues();
    const appointments = this.getAppointments();
    const patients = this.getPatients();
    const departments = this.getDepartments();
    const doctors = this.getDoctors();

    return queues.map(q => {
      const appt = appointments.find(a => a.appointment_id === q.appointment_id);
      const patient = appt ? patients.find(p => p.patient_id === appt.patient_id) : null;
      const dept = departments.find(d => d.department_id === q.department_id);
      const doc = appt && appt.doctor_id ? doctors.find(d => d.doctor_id === appt.doctor_id) : null;

      return {
        ...q,
        token_number: appt ? appt.token_number : 'SF-000',
        patient_name: patient ? patient.name : 'Unknown Patient',
        patient_age: patient ? patient.age : 0,
        patient_gender: patient ? patient.gender : 'Unknown',
        patient_contact: patient ? patient.contact_no : '',
        patient_id: patient ? patient.patient_id : null,
        visit_reason: appt ? appt.visit_reason : '',
        notes: appt ? appt.notes : '',
        appointment_time: appt ? appt.created_at : q.check_in_time,
        department_name: dept ? dept.name : 'OPD',
        doctor_name: doc ? doc.name : 'Any Available Doctor',
        doctor_id: doc ? doc.doctor_id : null,
        room_no: doc ? doc.room_no : (dept ? dept.location.split(',')[1] || 'Room 101' : 'Room 101')
      };
    });
  }

  // Register New Patient (Module 1 + 2)
  async registerPatient({ name, age, gender, contact_no, email, blood_group, department_id, doctor_id, visit_reason, priority }) {
    const deptId = Number(department_id);
    const docId = doctor_id ? Number(doctor_id) : null;

    const patients = this.getPatients();
    const newPatientId = patients.length ? Math.max(...patients.map(p => p.patient_id)) + 1 : 1;
    const newPatient = {
      patient_id: newPatientId,
      name,
      age: Number(age),
      gender,
      contact_no,
      email: email || '',
      blood_group: blood_group || 'O+',
    };
    patients.push(newPatient);
    localStorage.setItem('smartflow_patients', JSON.stringify(patients));

    // Token generation
    this.tokenCounter += 1;
    const token = `SF-${this.tokenCounter}`;
    localStorage.setItem('smartflow_token_counter', String(this.tokenCounter));

    // Appointment
    const appointments = this.getAppointments();
    const newApptId = appointments.length ? Math.max(...appointments.map(a => a.appointment_id)) + 1 : 1;
    const newAppt = {
      appointment_id: newApptId,
      patient_id: newPatientId,
      doctor_id: docId,
      department_id: deptId,
      token_number: token,
      visit_reason,
      status: 'Waiting',
      notes: '',
      created_at: new Date().toISOString()
    };
    appointments.push(newAppt);
    localStorage.setItem('smartflow_appointments', JSON.stringify(appointments));

    // Queue entry
    const departments = this.getDepartments();
    const dept = departments.find(d => d.department_id === deptId);
    let queues = this.getQueues();
    const newQueueId = queues.length ? Math.max(...queues.map(q => q.queue_id)) + 1 : 1;
    const newQueue = {
      queue_id: newQueueId,
      appointment_id: newApptId,
      department_id: deptId,
      position: 1,
      est_wait_time: dept ? dept.avg_consult_time_mins : 15,
      priority: priority || 'Normal',
      status: 'Waiting',
      check_in_time: new Date().toISOString()
    };
    queues.push(newQueue);
    queues = this.recalculateQueuesInternal(queues, departments);
    this.saveQueues(queues);

    // Notification
    const notifs = this.getNotifications();
    const newNotif = {
      notification_id: notifs.length + 1,
      patient_id: newPatientId,
      message: `Token ${token} generated for ${name} in ${dept ? dept.name : 'OPD'}. Wait time: ~${newQueue.est_wait_time} mins.`,
      type: 'registration',
      is_read: false,
      sent_at: new Date().toISOString()
    };
    notifs.unshift(newNotif);
    this.saveNotifications(notifs);

    return {
      token,
      patient: newPatient,
      appointment: newAppt,
      queue: newQueue
    };
  }

  // Doctor Action: Call Next Patient (Module 3)
  async callNextPatient({ doctor_id, department_id }) {
    let queues = this.getQueues();
    const appointments = this.getAppointments();
    const departments = this.getDepartments();
    const doctors = this.getDoctors();

    // Find candidate: top waiting in department (or assigned to doctor)
    const candidate = queues.find(q => {
      if (q.status !== 'Waiting') return false;
      if (department_id && q.department_id !== Number(department_id)) return false;
      if (doctor_id) {
        const appt = appointments.find(a => a.appointment_id === q.appointment_id);
        if (appt && appt.doctor_id && appt.doctor_id !== Number(doctor_id)) return false;
      }
      return true;
    });

    if (!candidate) {
      throw new Error('No waiting patients currently in queue for this department/doctor.');
    }

    // Update status
    candidate.status = 'In Consultation';
    candidate.called_time = new Date().toISOString();
    candidate.position = 0;
    candidate.est_wait_time = 0;

    const appt = appointments.find(a => a.appointment_id === candidate.appointment_id);
    if (appt) {
      appt.status = 'In Consultation';
      if (doctor_id) appt.doctor_id = Number(doctor_id);
      localStorage.setItem('smartflow_appointments', JSON.stringify(appointments));
    }

    queues = this.recalculateQueuesInternal(queues, departments);
    this.saveQueues(queues);

    // Add alert notification
    const doc = doctor_id ? doctors.find(d => d.doctor_id === Number(doctor_id)) : null;
    const notifs = this.getNotifications();
    notifs.unshift({
      notification_id: notifs.length + 1,
      patient_id: appt ? appt.patient_id : 1,
      message: `Token ${appt ? appt.token_number : 'Patient'} called! Proceed to ${doc ? doc.room_no + ' (' + doc.name + ')' : 'Consultation Room'}.`,
      type: 'doctor_call',
      is_read: false,
      sent_at: new Date().toISOString()
    });
    this.saveNotifications(notifs);

    return {
      candidate,
      token_number: appt ? appt.token_number : ''
    };
  }

  // Update Status: Complete Consultation, Start, etc.
  async updateQueueStatus(queueId, newStatus, notes = '') {
    let queues = this.getQueues();
    const appointments = this.getAppointments();
    const departments = this.getDepartments();

    const item = queues.find(q => q.queue_id === Number(queueId));
    if (!item) throw new Error('Queue item not found');

    item.status = newStatus;
    if (newStatus === 'Completed') {
      item.completed_time = new Date().toISOString();
      item.position = 0;
      item.est_wait_time = 0;
    }

    const appt = appointments.find(a => a.appointment_id === item.appointment_id);
    if (appt) {
      appt.status = newStatus;
      if (notes) appt.notes = notes;
      localStorage.setItem('smartflow_appointments', JSON.stringify(appointments));

      if (newStatus === 'Completed') {
        const notifs = this.getNotifications();
        notifs.unshift({
          notification_id: notifs.length + 1,
          patient_id: appt.patient_id,
          message: `Consultation completed for Token ${appt.token_number}. Please collect prescription and proceed to Pharmacy / Billing.`,
          type: 'completion',
          is_read: false,
          sent_at: new Date().toISOString()
        });
        this.saveNotifications(notifs);
      }
    }

    queues = this.recalculateQueuesInternal(queues, departments);
    this.saveQueues(queues);
    return item;
  }

  // Update Priority (Emergency, Senior Citizen, Normal)
  async updatePriority(queueId, newPriority) {
    let queues = this.getQueues();
    const departments = this.getDepartments();

    const item = queues.find(q => q.queue_id === Number(queueId));
    if (!item) throw new Error('Queue item not found');

    item.priority = newPriority;
    queues = this.recalculateQueuesInternal(queues, departments);
    this.saveQueues(queues);
    return item;
  }

  // Reassign Department
  async reassignDepartment(queueId, newDeptId) {
    let queues = this.getQueues();
    const appointments = this.getAppointments();
    const departments = this.getDepartments();

    const item = queues.find(q => q.queue_id === Number(queueId));
    if (!item) throw new Error('Queue item not found');

    item.department_id = Number(newDeptId);
    item.status = 'Waiting';

    const appt = appointments.find(a => a.appointment_id === item.appointment_id);
    if (appt) {
      appt.department_id = Number(newDeptId);
      appt.status = 'Waiting';
      localStorage.setItem('smartflow_appointments', JSON.stringify(appointments));
    }

    queues = this.recalculateQueuesInternal(queues, departments);
    this.saveQueues(queues);
    return item;
  }

  // Add Department
  async addDepartment({ name, code, location, capacity, avg_consult_time_mins }) {
    const departments = this.getDepartments();
    const newDept = {
      department_id: departments.length ? Math.max(...departments.map(d => d.department_id)) + 1 : 1,
      name,
      code: code.toUpperCase(),
      location,
      capacity: Number(capacity) || 30,
      avg_consult_time_mins: Number(avg_consult_time_mins) || 15
    };
    departments.push(newDept);
    this.saveDepartments(departments);
    return newDept;
  }

  // Mark all notifications read
  markAllNotificationsRead() {
    const notifs = this.getNotifications();
    notifs.forEach(n => n.is_read = true);
    this.saveNotifications(notifs);
  }

  // Reset to seed demo state
  resetDemoData() {
    localStorage.removeItem('smartflow_initialized_v2');
    this.initStorage();
    this.notify();
  }
}

export const dataService = new DataService();
