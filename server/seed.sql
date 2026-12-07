-- ========================================================
-- SMARTFLOW: SEED DATA FOR DEMONSTRATION & VIVA
-- ========================================================

USE smartflow_db;

-- SEED DEPARTMENTS
INSERT INTO departments (department_id, name, code, location, capacity, avg_consult_time_mins) VALUES
(1, 'General Medicine', 'GEN', 'Block A, 1st Floor, Room 101-105', 40, 12),
(2, 'Cardiology', 'CARD', 'Block B, 2nd Floor, Room 201-204', 25, 20),
(3, 'Orthopedics', 'ORTH', 'Block A, Ground Floor, Room 012', 30, 15),
(4, 'Pediatrics', 'PED', 'Block C, 1st Floor, Room 110-112', 35, 14),
(5, 'Laboratory / Diagnostics', 'LAB', 'Block D, Basement Floor, Room B01', 50, 10),
(6, 'Pharmacy', 'PHARM', 'Central Block, Ground Floor Counter 1-4', 60, 5),
(7, 'Billing & Discharge', 'BILL', 'Central Block, Counter 5-8', 50, 8);

-- SEED DOCTORS
INSERT INTO doctors (doctor_id, name, department_id, specialization, room_no, is_available) VALUES
(1, 'Dr. R. Karthikeyan', 2, 'Senior Interventional Cardiologist', 'B-201', TRUE),
(2, 'Dr. S. Anitha', 1, 'General Physician & Internal Medicine', 'A-102', TRUE),
(3, 'Dr. V. Rajesh', 3, 'Consultant Orthopedic Surgeon', 'A-012', TRUE),
(4, 'Dr. M. Deepa', 4, 'Chief Pediatrician', 'C-110', TRUE),
(5, 'Dr. K. Suresh', 5, 'Chief Pathologist & Radiologist', 'D-B01', TRUE),
(6, 'Dr. P. Swaminathan', 1, 'Family Medicine Specialist', 'A-104', TRUE);

-- SEED PATIENTS
INSERT INTO patients (patient_id, name, age, gender, contact_no, email, blood_group) VALUES
(1, 'R. Ramesh Kumar', 54, 'Male', '+91 98421 11021', 'ramesh.k@gmail.com', 'O+'),
(2, 'S. Priya Dharshini', 29, 'Female', '+91 97890 22345', 'priya.d@yahoo.com', 'B+'),
(3, 'M. Iqbal Ahmed', 42, 'Male', '+91 99440 33456', 'iqbal.ahmed@outlook.com', 'A+'),
(4, 'Baby V. Meena (Parent: Vijay)', 6, 'Female', '+91 94433 44567', 'vijay.p@gmail.com', 'O+'),
(5, 'K. Balasubramanian', 67, 'Male', '+91 98944 55678', 'bala.subra@gmail.com', 'AB+'),
(6, 'A. Sneha Reddy', 34, 'Female', '+91 96291 66789', 'sneha.r@gmail.com', 'B-'),
(7, 'T. Christopher', 48, 'Male', '+91 98432 77890', 'chris.t@gmail.com', 'A-'),
(8, 'G. Lakshmi Narayanan', 61, 'Male', '+91 97901 88901', 'lakshmi.n@gmail.com', 'O+');

-- SEED APPOINTMENTS
INSERT INTO appointments (appointment_id, patient_id, doctor_id, department_id, token_number, visit_reason, status, notes) VALUES
(1, 1, 1, 2, 'SF-101', 'Chest tightness and high blood pressure follow-up', 'Waiting', 'Recommended ECG before consultation.'),
(2, 2, 2, 1, 'SF-102', 'High fever and viral flu symptoms for 3 days', 'In Consultation', 'Patient currently inside Room A-102 with Dr. Anitha.'),
(3, 3, 3, 3, 'SF-103', 'Right knee pain and difficulty walking', 'Waiting', 'Requires knee X-Ray review.'),
(4, 4, 4, 4, 'SF-104', 'Routine pediatric vaccination and growth check', 'Completed', 'Administered MMR vaccine. Advised paracetamol if fever persists.'),
(5, 5, 5, 5, 'SF-105', 'Complete Blood Count (CBC) and Lipid Profile', 'Waiting', 'Fasting sample to be drawn.'),
(6, 6, 2, 1, 'SF-106', 'Severe migraine and nausea', 'Waiting', 'Awaiting doctor consultation.'),
(7, 7, 3, 3, 'SF-107', 'Shoulder dislocation recovery review', 'Waiting', 'Physiotherapy guidance scheduled.'),
(8, 8, 1, 2, 'SF-108', 'Post-angioplasty 6-month routine check', 'Completed', 'Vitals normal, continued current medication.');

-- SEED QUEUES
INSERT INTO queues (queue_id, appointment_id, department_id, position, est_wait_time, priority, status) VALUES
(1, 1, 2, 1, 12, 'Senior Citizen', 'Waiting'),
(2, 2, 1, 0, 0, 'Normal', 'In Consultation'),
(3, 3, 3, 1, 15, 'Normal', 'Waiting'),
(4, 4, 4, 0, 0, 'Normal', 'Completed'),
(5, 5, 5, 1, 10, 'Senior Citizen', 'Waiting'),
(6, 6, 1, 1, 14, 'Normal', 'Waiting'),
(7, 7, 3, 2, 28, 'Normal', 'Waiting'),
(8, 8, 2, 0, 0, 'Senior Citizen', 'Completed');

-- SEED NOTIFICATIONS
INSERT INTO notifications (notification_id, patient_id, message, type, is_read) VALUES
(1, 1, 'Welcome to SmartFlow! Your token SF-101 is registered in Cardiology. Current wait: ~12 mins.', 'registration', FALSE),
(2, 1, 'Queue Update: You are currently position #1 in Cardiology queue.', 'queue_update', FALSE),
(3, 2, 'Doctor Called: Dr. S. Anitha has called token SF-102 to Room A-102.', 'doctor_call', TRUE),
(4, 3, 'Your token SF-103 is active. Please proceed towards Block A, Room 012.', 'queue_update', FALSE),
(5, 4, 'Consultation Completed. Please collect your prescription and visit the Pharmacy.', 'completion', TRUE),
(6, 5, 'Laboratory Token SF-105 is scheduled. Please report to Basement Phlebotomy Room.', 'registration', FALSE);
