# SmartFlow — Smart Hospital Patient Flow Management System

Developed by the **Department of Computer Science and Engineering**  
**Hindusthan College of Engineering and Technology (HICET)**, Coimbatore.

### Project Team Members
- **Dharani Dharan D**
- **Eshwar M**
- **Dhanusu R**
- **Aravinth M**
- **Akash M**

**Faculty Project Guide:** Dr. Karthikeyan K, M.E., Ph.D.  
*Department of Computer Science and Engineering*

---

## 1. Project Overview

**SmartFlow** is a modern healthcare SaaS prototype designed to digitize outpatient department (OPD) patient journeys. It replaces physical token queues and paper forms with:
1. **Digital Check-In & Token Generation:** Instant unique token issuance (e.g., `SF-101`, `SF-102`).
2. **Dynamic Queue Logic:** FIFO queue ordering with automated priority sorting (Emergency, Senior Citizen, Normal).
3. **Real-Time Doctor Station:** Single-click *"Call Next Patient"*, live consultation room assignments, and clinical note entry.
4. **Hospital-Wide Centralized State:** Cross-department patient handoff between Consultation, Diagnostics, Pharmacy, and Billing.
5. **Executive Admin Dashboard:** Real-time throughput graphs, OPD workload distributions with Recharts, and 1-click CSV report exports.

---

## 2. Technology Stack

- **Frontend:** React 18 with Vite
- **Styling:** Tailwind CSS (Custom healthcare UI theme)
- **Icons:** Lucide React
- **Analytics & Data Visualizations:** Recharts (Bar charts, Area charts, Donut charts)
- **Backend API:** Node.js + Express REST API (`server/server.js`)
- **Database:** MySQL 8.0 schema with relational integrity (`server/schema.sql` and `server/seed.sql`)
- **Real-Time State:** Dual-mode architecture with live REST API syncing and persistent offline localStorage fallback.

---

## 3. The Five Core Modules

| Module | Purpose | Key Features |
|---|---|---|
| **Module 1: Registration** | Captures patient demographics & check-in details | Name, age, gender, contact, blood group, department, doctor, visit reason & triage priority |
| **Module 2: Queue Management** | Maintains real-time queue ordering & wait times | Dynamic calculation: $\text{Est. Wait} = \text{Queue Pos} \times \text{Avg. Service Duration}$; auto-recalculation upon doctor call |
| **Module 3: Doctor Consultation** | Clinical care station for physicians | One-click *Call Next*, consultation timer, observation notes, and *Mark Complete* |
| **Module 4: In-App Notifications** | Live alerts for patient touchpoints | Notifications for registration, token call to room, queue position changes, and completion |
| **Module 5: Analytics & Reporting** | Administrative operational visibility | OPD capacity loads, hourly throughput, wait time benchmarks, and downloadable CSV audits |

---

## 4. Database Schema (Six Core Relational Entities)

1. **`PATIENT`**: `patient_id (PK)`, `name`, `age`, `gender`, `contact_no`, `email`, `blood_group`
2. **`DEPARTMENT`**: `department_id (PK)`, `name`, `code`, `location`, `capacity`, `avg_consult_time_mins`
3. **`DOCTOR`**: `doctor_id (PK)`, `name`, `department_id (FK)`, `specialization`, `room_no`, `is_available`
4. **`APPOINTMENT`**: `appointment_id (PK)`, `patient_id (FK)`, `doctor_id (FK)`, `department_id (FK)`, `token_number`, `visit_reason`, `status`, `notes`
5. **`QUEUE`**: `queue_id (PK)`, `appointment_id (FK)`, `department_id (FK)`, `position`, `est_wait_time`, `priority`, `status`, `check_in_time`
6. **`NOTIFICATION`**: `notification_id (PK)`, `patient_id (FK)`, `message`, `type`, `is_read`, `sent_at`

SQL schema files:
- [server/schema.sql](file:///d:/smart%20flow/server/schema.sql)
- [server/seed.sql](file:///d:/smart%20flow/server/seed.sql)

---

## 5. How to Run Locally

### Prerequisites
- Node.js (v18 or higher) and npm

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Express Backend API
```bash
node server/server.js
```
The REST API server will run at `http://localhost:5000`.

### Step 3: Start the Vite Frontend Development Server
In a new terminal window:
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## 6. Demo Accounts & Viva Testing Shortcuts

The application includes a 1-click role switcher in the top navigation bar and on the login page:

| Role | Demo Credentials | Key Features to Test |
|---|---|---|
| **Patient** | `ramesh.k@gmail.com` / `smartflow123` | View live token `SF-101`, test **+ New Check-In** to generate a new token (e.g. `SF-109`), view visual 4-step stepper |
| **Doctor** | `dr.karthikeyan@smartflow.hospital` / `smartflow123` | Switch doctors, click **Call Next Patient** (triggers audio chime and promotes patient to *In Consultation*), write clinical notes, click **Complete** |
| **Admin** | `admin@smartflow.hospital` / `smartflow123` | Inspect Recharts workload charts, filter all patients in Queue Control, add new departments, click **Export CSV** |

---

## 7. Viva Voce Q&A Cheat Sheet

**Q1: How does SmartFlow estimate waiting times?**  
*Answer:* SmartFlow tracks the average consultation time per department (e.g., Cardiology = 20 mins, General Medicine = 12 mins). A patient's estimated wait time is calculated dynamically as $\text{Position} \times \text{Avg Consult Time}$. When any doctor completes a consultation or calls the next patient, all queue positions in that department recalculate automatically.

**Q2: How does the system handle emergencies and senior citizens?**  
*Answer:* The queue prioritization engine assigns higher sorting weights to Emergency (weight 3) and Senior Citizen (weight 2) over Normal (weight 1), positioning urgent patients ahead of standard arrivals.

**Q3: What happens if the backend server or MySQL database is offline?**  
*Answer:* SmartFlow features a resilient dual-mode data service. If the Express REST API is unreachable, the frontend automatically falls back to an in-browser localStorage database with the exact same data schema and event bus, ensuring the viva demo never crashes.
