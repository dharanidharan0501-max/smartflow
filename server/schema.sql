-- ========================================================
-- SMARTFLOW: SMART HOSPITAL PATIENT FLOW MANAGEMENT SYSTEM
-- Hindusthan College of Engineering and Technology - Dept of CSE
-- MySQL Database Schema (Six Core Entities + Indexes)
-- ========================================================

CREATE DATABASE IF NOT EXISTS smartflow_db;
USE smartflow_db;

-- 1. DEPARTMENT ENTITY
CREATE TABLE IF NOT EXISTS departments (
    department_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(10) NOT NULL,
    location VARCHAR(100) NOT NULL,
    capacity INT DEFAULT 30,
    avg_consult_time_mins INT DEFAULT 15,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. PATIENT ENTITY
CREATE TABLE IF NOT EXISTS patients (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    contact_no VARCHAR(20) NOT NULL,
    email VARCHAR(100) NULL,
    blood_group VARCHAR(5) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. DOCTOR ENTITY
CREATE TABLE IF NOT EXISTS doctors (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department_id INT NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    room_no VARCHAR(20) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE CASCADE
);

-- 4. APPOINTMENT ENTITY
CREATE TABLE IF NOT EXISTS appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NULL,
    department_id INT NOT NULL,
    token_number VARCHAR(20) NOT NULL UNIQUE,
    visit_reason VARCHAR(255) NOT NULL,
    appointment_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Registered', 'Waiting', 'In Consultation', 'Completed', 'Cancelled') DEFAULT 'Registered',
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE CASCADE
);

-- 5. QUEUE ENTITY
CREATE TABLE IF NOT EXISTS queues (
    queue_id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT NOT NULL UNIQUE,
    department_id INT NOT NULL,
    position INT NOT NULL,
    est_wait_time INT NOT NULL DEFAULT 15, -- in minutes
    priority ENUM('Normal', 'Senior Citizen', 'Emergency') DEFAULT 'Normal',
    status ENUM('Waiting', 'Called', 'In Consultation', 'Completed', 'Skipped') DEFAULT 'Waiting',
    check_in_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    called_time TIMESTAMP NULL,
    completed_time TIMESTAMP NULL,
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id) ON DELETE CASCADE,
    FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE CASCADE
);

-- 6. NOTIFICATION ENTITY
CREATE TABLE IF NOT EXISTS notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    message TEXT NOT NULL,
    type ENUM('registration', 'queue_update', 'doctor_call', 'completion', 'general') DEFAULT 'queue_update',
    is_read BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE
);

-- PERFORMANCE INDEXES
CREATE INDEX idx_appointments_patient ON appointments(patient_id);
CREATE INDEX idx_appointments_dept ON appointments(department_id);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_queues_dept_status ON queues(department_id, status);
CREATE INDEX idx_queues_position ON queues(position);
CREATE INDEX idx_notifications_patient ON notifications(patient_id);
