import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory data store initialized from PPT specifications & seed data
let departments = [
  { department_id: 1, name: 'General Medicine', code: 'GEN', location: 'Block A, 1st Floor, Room 101-105', capacity: 40, avg_consult_time_mins: 12 },
  { department_id: 2, name: 'Cardiology', code: 'CARD', location: 'Block B, 2nd Floor, Room 201-204', capacity: 25, avg_consult_time_mins: 20 },
  { department_id: 3, name: 'Orthopedics', code: 'ORTH', location: 'Block A, Ground Floor, Room 012', capacity: 30, avg_consult_time_mins: 15 },
  { department_id: 4, name: 'Pediatrics', code: 'PED', location: 'Block C, 1st Floor, Room 110-112', capacity: 35, avg_consult_time_mins: 14 },
  { department_id: 5, name: 'Laboratory / Diagnostics', code: 'LAB', location: 'Block D, Basement Floor, Room B01', capacity: 50, avg_consult_time_mins: 10 },
  { department_id: 6, name: 'Pharmacy', code: 'PHARM', location: 'Central Block, Ground Floor Counter 1-4', capacity: 60, avg_consult_time_mins: 5 },
  { department_id: 7, name: 'Billing & Discharge', code: 'BILL', location: 'Central Block, Counter 5-8', capacity: 50, avg_consult_time_mins: 8 },
];

let doctors = [
  { doctor_id: 1, name: 'Dr. R. Karthikeyan', department_id: 2, specialization: 'Senior Interventional Cardiologist', room_no: 'B-201', is_available: true },
  { doctor_id: 2, name: 'Dr. S. Anitha', department_id: 1, specialization: 'General Physician & Internal Medicine', room_no: 'A-102', is_available: true },
  { doctor_id: 3, name: 'Dr. V. Rajesh', department_id: 3, specialization: 'Consultant Orthopedic Surgeon', room_no: 'A-012', is_available: true },
  { doctor_id: 4, name: 'Dr. M. Deepa', department_id: 4, specialization: 'Chief Pediatrician', room_no: 'C-110', is_available: true },
  { doctor_id: 5, name: 'Dr. K. Suresh', department_id: 5, specialization: 'Chief Pathologist & Radiologist', room_no: 'D-B01', is_available: true },
  { doctor_id: 6, name: 'Dr. P. Swaminathan', department_id: 1, specialization: 'Family Medicine Specialist', room_no: 'A-104', is_available: true },
];

let patients = [
  { patient_id: 1, name: 'R. Ramesh Kumar', age: 54, gender: 'Male', contact_no: '+91 98421 11021', email: 'ramesh.k@gmail.com', blood_group: 'O+' },
  { patient_id: 2, name: 'S. Priya Dharshini', age: 29, gender: 'Female', contact_no: '+91 97890 22345', email: 'priya.d@yahoo.com', blood_group: 'B+' },
  { patient_id: 3, name: 'M. Iqbal Ahmed', age: 42, gender: 'Male', contact_no: '+91 99440 33456', email: 'iqbal.ahmed@outlook.com', blood_group: 'A+' },
  { patient_id: 4, name: 'Baby V. Meena (Parent: Vijay)', age: 6, gender: 'Female', contact_no: '+91 94433 44567', email: 'vijay.p@gmail.com', blood_group: 'O+' },
  { patient_id: 5, name: 'K. Balasubramanian', age: 67, gender: 'Male', contact_no: '+91 98944 55678', email: 'bala.subra@gmail.com', blood_group: 'AB+' },
  { patient_id: 6, name: 'A. Sneha Reddy', age: 34, gender: 'Female', contact_no: '+91 96291 66789', email: 'sneha.r@gmail.com', blood_group: 'B-' },
  { patient_id: 7, name: 'T. Christopher', age: 48, gender: 'Male', contact_no: '+91 98432 77890', email: 'chris.t@gmail.com', blood_group: 'A-' },
  { patient_id: 8, name: 'G. Lakshmi Narayanan', age: 61, gender: 'Male', contact_no: '+91 97901 88901', email: 'lakshmi.n@gmail.com', blood_group: 'O+' },
];

let appointments = [
  { appointment_id: 1, patient_id: 1, doctor_id: 1, department_id: 2, token_number: 'SF-101', visit_reason: 'Chest tightness and high blood pressure follow-up', status: 'Waiting', notes: 'Recommended ECG before consultation.', created_at: '2026-10-09 09:15:00' },
  { appointment_id: 2, patient_id: 2, doctor_id: 2, department_id: 1, token_number: 'SF-102', visit_reason: 'High fever and viral flu symptoms for 3 days', status: 'In Consultation', notes: 'Patient currently inside Room A-102 with Dr. Anitha.', created_at: '2026-10-09 09:25:00' },
  { appointment_id: 3, patient_id: 3, doctor_id: 3, department_id: 3, token_number: 'SF-103', visit_reason: 'Right knee pain and difficulty walking', status: 'Waiting', notes: 'Requires knee X-Ray review.', created_at: '2026-10-09 09:40:00' },
  { appointment_id: 4, patient_id: 4, doctor_id: 4, department_id: 4, token_number: 'SF-104', visit_reason: 'Routine pediatric vaccination and growth check', status: 'Completed', notes: 'Administered MMR vaccine. Advised paracetamol if fever persists.', created_at: '2026-10-09 08:30:00' },
  { appointment_id: 5, patient_id: 5, doctor_id: 5, department_id: 5, token_number: 'SF-105', visit_reason: 'Complete Blood Count (CBC) and Lipid Profile', status: 'Waiting', notes: 'Fasting sample to be drawn.', created_at: '2026-10-09 10:00:00' },
  { appointment_id: 6, patient_id: 6, doctor_id: 2, department_id: 1, token_number: 'SF-106', visit_reason: 'Severe migraine and nausea', status: 'Waiting', notes: 'Awaiting doctor consultation.', created_at: '2026-10-09 10:10:00' },
  { appointment_id: 7, patient_id: 7, doctor_id: 3, department_id: 3, token_number: 'SF-107', visit_reason: 'Shoulder dislocation recovery review', status: 'Waiting', notes: 'Physiotherapy guidance scheduled.', created_at: '2026-10-09 10:20:00' },
  { appointment_id: 8, patient_id: 8, doctor_id: 1, department_id: 2, token_number: 'SF-108', visit_reason: 'Post-angioplasty 6-month routine check', status: 'Completed', notes: 'Vitals normal, continued current medication.', created_at: '2026-10-09 08:45:00' },
];

let queues = [
  { queue_id: 1, appointment_id: 1, department_id: 2, position: 1, est_wait_time: 12, priority: 'Senior Citizen', status: 'Waiting', check_in_time: '2026-10-09 09:15:00' },
  { queue_id: 2, appointment_id: 2, department_id: 1, position: 0, est_wait_time: 0, priority: 'Normal', status: 'In Consultation', check_in_time: '2026-10-09 09:25:00' },
  { queue_id: 3, appointment_id: 3, department_id: 3, position: 1, est_wait_time: 15, priority: 'Normal', status: 'Waiting', check_in_time: '2026-10-09 09:40:00' },
  { queue_id: 4, appointment_id: 4, department_id: 4, position: 0, est_wait_time: 0, priority: 'Normal', status: 'Completed', check_in_time: '2026-10-09 08:30:00' },
  { queue_id: 5, appointment_id: 5, department_id: 5, position: 1, est_wait_time: 10, priority: 'Senior Citizen', status: 'Waiting', check_in_time: '2026-10-09 10:00:00' },
  { queue_id: 6, appointment_id: 6, department_id: 1, position: 1, est_wait_time: 14, priority: 'Normal', status: 'Waiting', check_in_time: '2026-10-09 10:10:00' },
  { queue_id: 7, appointment_id: 7, department_id: 3, position: 2, est_wait_time: 28, priority: 'Normal', status: 'Waiting', check_in_time: '2026-10-09 10:20:00' },
  { queue_id: 8, appointment_id: 8, department_id: 2, position: 0, est_wait_time: 0, priority: 'Senior Citizen', status: 'Completed', check_in_time: '2026-10-09 08:45:00' },
];

let notifications = [
  { notification_id: 1, patient_id: 1, message: 'Welcome to SmartFlow! Your token SF-101 is registered in Cardiology. Current wait: ~12 mins.', type: 'registration', is_read: false, sent_at: '2026-10-09 09:15:00' },
  { notification_id: 2, patient_id: 1, message: 'Queue Update: You are currently position #1 in Cardiology queue.', type: 'queue_update', is_read: false, sent_at: '2026-10-09 09:20:00' },
  { notification_id: 3, patient_id: 2, message: 'Doctor Called: Dr. S. Anitha has called token SF-102 to Room A-102.', type: 'doctor_call', is_read: true, sent_at: '2026-10-09 09:30:00' },
  { notification_id: 4, patient_id: 3, message: 'Your token SF-103 is active. Please proceed towards Block A, Room 012.', type: 'queue_update', is_read: false, sent_at: '2026-10-09 09:42:00' },
  { notification_id: 5, patient_id: 4, message: 'Consultation Completed. Please collect your prescription and visit the Pharmacy.', type: 'completion', is_read: true, sent_at: '2026-10-09 09:05:00' },
  { notification_id: 6, patient_id: 5, message: 'Laboratory Token SF-105 is scheduled. Please report to Basement Phlebotomy Room.', type: 'registration', is_read: false, sent_at: '2026-10-09 10:01:00' },
];

let tokenCounter = 109;

// Helper: recalculate queue positions and estimated wait times
function recalculateQueues() {
  const depts = [...new Set(queues.map(q => q.department_id))];
  
  depts.forEach(deptId => {
    const dept = departments.find(d => d.department_id === deptId);
    const avgTime = dept ? dept.avg_consult_time_mins : 15;
    
    // Sort waiting: Emergency first, then Senior Citizen, then Normal, then by check_in_time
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
}

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'SmartFlow Hospital API',
    institution: 'Hindusthan College of Engineering and Technology - Dept of CSE',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// 2. Departments
app.get('/api/departments', (req, res) => {
  res.json(departments);
});

app.post('/api/departments', (req, res) => {
  const { name, code, location, capacity, avg_consult_time_mins } = req.body;
  if (!name || !code || !location) {
    return res.status(400).json({ error: 'Name, code, and location are required' });
  }
  const newDept = {
    department_id: departments.length ? Math.max(...departments.map(d => d.department_id)) + 1 : 1,
    name,
    code: code.toUpperCase(),
    location,
    capacity: Number(capacity) || 30,
    avg_consult_time_mins: Number(avg_consult_time_mins) || 15
  };
  departments.push(newDept);
  res.status(201).json(newDept);
});

// 3. Doctors
app.get('/api/doctors', (req, res) => {
  const enriched = doctors.map(doc => {
    const dept = departments.find(d => d.department_id === doc.department_id);
    return { ...doc, department_name: dept ? dept.name : 'Unknown' };
  });
  res.json(enriched);
});

// 4. Patients
app.get('/api/patients', (req, res) => {
  res.json(patients);
});

// 5. Patient Registration (Module 1 & 2: Token Generation + Queue Insertion)
app.post('/api/patients/register', (req, res) => {
  const { name, age, gender, contact_no, email, blood_group, department_id, doctor_id, visit_reason, priority } = req.body;

  if (!name || !age || !gender || !contact_no || !department_id || !visit_reason) {
    return res.status(400).json({ error: 'Please provide all required registration fields' });
  }

  // 1. Create Patient
  const newPatientId = patients.length ? Math.max(...patients.map(p => p.patient_id)) + 1 : 1;
  const newPatient = {
    patient_id: newPatientId,
    name,
    age: Number(age),
    gender,
    contact_no,
    email: email || '',
    blood_group: blood_group || 'Unknown',
  };
  patients.push(newPatient);

  // 2. Generate unique token e.g. SF-109
  const tokenNumber = `SF-${tokenCounter++}`;

  // 3. Create Appointment
  const newApptId = appointments.length ? Math.max(...appointments.map(a => a.appointment_id)) + 1 : 1;
  const newAppt = {
    appointment_id: newApptId,
    patient_id: newPatientId,
    doctor_id: doctor_id ? Number(doctor_id) : null,
    department_id: Number(department_id),
    token_number: tokenNumber,
    visit_reason,
    status: 'Waiting',
    notes: '',
    created_at: new Date().toISOString()
  };
  appointments.push(newAppt);

  // 4. Insert into Queue
  const dept = departments.find(d => d.department_id === Number(department_id));
  const newQueueId = queues.length ? Math.max(...queues.map(q => q.queue_id)) + 1 : 1;
  const newQueue = {
    queue_id: newQueueId,
    appointment_id: newApptId,
    department_id: Number(department_id),
    position: 0, // calculated below
    est_wait_time: dept ? dept.avg_consult_time_mins : 15,
    priority: priority || 'Normal',
    status: 'Waiting',
    check_in_time: new Date().toISOString()
  };
  queues.push(newQueue);
  recalculateQueues();

  // 5. Create In-App Notification
  const newNotifId = notifications.length ? Math.max(...notifications.map(n => n.notification_id)) + 1 : 1;
  const newNotif = {
    notification_id: newNotifId,
    patient_id: newPatientId,
    message: `Token ${tokenNumber} generated for ${name} in ${dept ? dept.name : 'OPD'}. Estimated wait: ${newQueue.est_wait_time} mins.`,
    type: 'registration',
    is_read: false,
    sent_at: new Date().toISOString()
  };
  notifications.unshift(newNotif);

  res.status(201).json({
    success: true,
    patient: newPatient,
    appointment: newAppt,
    queue: newQueue,
    notification: newNotif,
    token: tokenNumber
  });
});

// 6. Queue list (Unified live view with all joined details)
app.get('/api/queue', (req, res) => {
  const fullQueue = queues.map(q => {
    const appt = appointments.find(a => a.appointment_id === q.appointment_id);
    const patient = appt ? patients.find(p => p.patient_id === appt.patient_id) : null;
    const dept = departments.find(d => d.department_id === q.department_id);
    const doc = appt && appt.doctor_id ? doctors.find(d => d.doctor_id === appt.doctor_id) : null;

    return {
      ...q,
      token_number: appt ? appt.token_number : 'N/A',
      patient_name: patient ? patient.name : 'Unknown',
      patient_age: patient ? patient.age : 'N/A',
      patient_gender: patient ? patient.gender : 'N/A',
      patient_contact: patient ? patient.contact_no : 'N/A',
      patient_id: patient ? patient.patient_id : null,
      visit_reason: appt ? appt.visit_reason : '',
      notes: appt ? appt.notes : '',
      department_name: dept ? dept.name : 'OPD',
      doctor_name: doc ? doc.name : 'Any Available Doctor',
      doctor_id: doc ? doc.doctor_id : null,
    };
  });

  res.json(fullQueue);
});

// 7. Doctor action: Call Next Patient (Module 3)
app.post('/api/queue/call-next', (req, res) => {
  const { doctor_id, department_id } = req.body;

  // Find the top waiting patient in this department (or assigned to this doctor)
  let candidate = queues.find(q => {
    if (q.status !== 'Waiting') return false;
    if (department_id && q.department_id !== Number(department_id)) return false;
    if (doctor_id) {
      const appt = appointments.find(a => a.appointment_id === q.appointment_id);
      if (appt && appt.doctor_id && appt.doctor_id !== Number(doctor_id)) return false;
    }
    return true;
  });

  if (!candidate) {
    return res.status(404).json({ error: 'No patients currently waiting in queue' });
  }

  candidate.status = 'In Consultation';
  candidate.called_time = new Date().toISOString();
  candidate.position = 0;
  candidate.est_wait_time = 0;

  const appt = appointments.find(a => a.appointment_id === candidate.appointment_id);
  if (appt) {
    appt.status = 'In Consultation';
    if (doctor_id) appt.doctor_id = Number(doctor_id);
  }

  const patient = appt ? patients.find(p => p.patient_id === appt.patient_id) : null;
  const doc = doctor_id ? doctors.find(d => d.doctor_id === Number(doctor_id)) : null;

  // Add notification
  if (patient) {
    notifications.unshift({
      notification_id: notifications.length + 1,
      patient_id: patient.patient_id,
      message: `Token ${appt.token_number} called! Please proceed immediately to ${doc ? doc.room_no + ' (' + doc.name + ')' : 'Consultation Room'}.`,
      type: 'doctor_call',
      is_read: false,
      sent_at: new Date().toISOString()
    });
  }

  recalculateQueues();
  res.json({ success: true, calledPatient: { ...candidate, token_number: appt ? appt.token_number : '' } });
});

// 8. Update queue item status (e.g., Mark Complete, Start Consultation)
app.put('/api/queue/:id/status', (req, res) => {
  const queueId = Number(req.params.id);
  const { status, notes } = req.body;

  const item = queues.find(q => q.queue_id === queueId);
  if (!item) return res.status(404).json({ error: 'Queue item not found' });

  item.status = status;
  if (status === 'Completed') {
    item.completed_time = new Date().toISOString();
    item.position = 0;
    item.est_wait_time = 0;
  }

  const appt = appointments.find(a => a.appointment_id === item.appointment_id);
  if (appt) {
    appt.status = status;
    if (notes !== undefined) appt.notes = notes;
    
    if (status === 'Completed') {
      notifications.unshift({
        notification_id: notifications.length + 1,
        patient_id: appt.patient_id,
        message: `Consultation completed for Token ${appt.token_number}. Please proceed to Pharmacy / Billing counter.`,
        type: 'completion',
        is_read: false,
        sent_at: new Date().toISOString()
      });
    }
  }

  recalculateQueues();
  res.json({ success: true, item, appointment: appt });
});

// 9. Notifications (Module 4)
app.get('/api/notifications', (req, res) => {
  res.json(notifications);
});

app.put('/api/notifications/read-all', (req, res) => {
  notifications.forEach(n => n.is_read = true);
  res.json({ success: true });
});

// 10. Analytics & Reporting (Module 5)
app.get('/api/analytics', (req, res) => {
  const totalToday = queues.length;
  const waitingCount = queues.filter(q => q.status === 'Waiting').length;
  const inConsultCount = queues.filter(q => q.status === 'In Consultation').length;
  const completedCount = queues.filter(q => q.status === 'Completed').length;
  
  const waitingItems = queues.filter(q => q.status === 'Waiting');
  const avgWaitTime = waitingItems.length 
    ? Math.round(waitingItems.reduce((acc, q) => acc + q.est_wait_time, 0) / waitingItems.length)
    : 14;

  const deptStats = departments.map(dept => {
    const deptQueues = queues.filter(q => q.department_id === dept.department_id);
    const waiting = deptQueues.filter(q => q.status === 'Waiting').length;
    const completed = deptQueues.filter(q => q.status === 'Completed').length;
    const inConsult = deptQueues.filter(q => q.status === 'In Consultation').length;
    return {
      department_id: dept.department_id,
      name: dept.name,
      code: dept.code,
      totalPatients: deptQueues.length,
      waiting,
      inConsult,
      completed,
      avgWait: dept.avg_consult_time_mins,
      capacity: dept.capacity,
      loadPercentage: Math.min(100, Math.round((deptQueues.length / dept.capacity) * 100))
    };
  });

  const hourlyFlow = [
    { hour: '08:00 AM', registered: 4, served: 3 },
    { hour: '09:00 AM', registered: 8, served: 6 },
    { hour: '10:00 AM', registered: 14, served: 9 },
    { hour: '11:00 AM', registered: 12, served: 11 },
    { hour: '12:00 PM', registered: 7, served: 8 },
    { hour: '01:00 PM', registered: 5, served: 4 },
    { hour: '02:00 PM', registered: 9, served: 7 },
  ];

  res.json({
    kpis: {
      totalToday: totalToday + 34, // includes morning served
      waitingCount,
      inConsultCount,
      completedCount: completedCount + 34,
      avgWaitTime,
      activeDoctors: doctors.filter(d => d.is_available).length
    },
    deptStats,
    hourlyFlow
  });
});

app.listen(PORT, () => {
  console.log(`SmartFlow Server running on http://localhost:${PORT}`);
  console.log(`Department of Computer Science & Engineering - Hindusthan College of Engineering and Technology`);
});
