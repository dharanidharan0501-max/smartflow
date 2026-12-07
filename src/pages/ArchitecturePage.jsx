import React from 'react';
import { Database, Server, Smartphone, Shield, Key, Layers, Laptop, CheckCircle2, FileCode2, HelpCircle } from 'lucide-react';

export function ArchitecturePage() {
  const schemaEntities = [
    {
      name: 'PATIENT',
      pk: 'patient_id (PK)',
      fields: ['name VARCHAR(100)', 'age INT', 'gender ENUM', 'contact_no VARCHAR(20)', 'email VARCHAR(100)', 'blood_group VARCHAR(5)'],
      relations: 'Referenced by APPOINTMENT, NOTIFICATION'
    },
    {
      name: 'DEPARTMENT',
      pk: 'department_id (PK)',
      fields: ['name VARCHAR(100)', 'code VARCHAR(10)', 'location VARCHAR(100)', 'capacity INT', 'avg_consult_time_mins INT'],
      relations: 'Referenced by DOCTOR, APPOINTMENT, QUEUE'
    },
    {
      name: 'DOCTOR',
      pk: 'doctor_id (PK)',
      fields: ['name VARCHAR(100)', 'department_id (FK)', 'specialization VARCHAR(100)', 'room_no VARCHAR(20)', 'is_available BOOLEAN'],
      relations: 'Foreign Key -> DEPARTMENT; Referenced by APPOINTMENT'
    },
    {
      name: 'APPOINTMENT',
      pk: 'appointment_id (PK)',
      fields: ['patient_id (FK)', 'doctor_id (FK)', 'department_id (FK)', 'token_number VARCHAR(20)', 'visit_reason VARCHAR(255)', 'status ENUM', 'notes TEXT'],
      relations: 'Foreign Keys -> PATIENT, DOCTOR, DEPARTMENT; Referenced by QUEUE'
    },
    {
      name: 'QUEUE',
      pk: 'queue_id (PK)',
      fields: ['appointment_id (FK)', 'department_id (FK)', 'position INT', 'est_wait_time INT', 'priority ENUM', 'status ENUM', 'check_in_time TIMESTAMP'],
      relations: 'Foreign Keys -> APPOINTMENT, DEPARTMENT'
    },
    {
      name: 'NOTIFICATION',
      pk: 'notification_id (PK)',
      fields: ['patient_id (FK)', 'message TEXT', 'type ENUM', 'is_read BOOLEAN', 'sent_at TIMESTAMP'],
      relations: 'Foreign Key -> PATIENT'
    }
  ];

  const vivaQuestions = [
    {
      q: 'How does SmartFlow dynamically calculate estimated waiting time?',
      a: 'The system computes: `Est. Wait Time = Queue Position × Department Average Service Duration`. As preceding patients complete consultations or get summoned, position and wait time recalculate automatically across the live state.'
    },
    {
      q: 'How are priority patients (Senior Citizens / Emergencies) handled?',
      a: 'Waiting queues sort primarily by priority weight (Emergency: 3, Senior Citizen: 2, Normal: 1) followed by arrival timestamp. This ensures critical emergencies jump to the top of the call sequence immediately.'
    },
    {
      q: 'What makes SmartFlow resilient if the MySQL backend or external network drops?',
      a: 'SmartFlow implements a dual-mode data service. It continuously probes the Express REST API, but falls back seamlessly to an in-memory & browser localStorage event bus with the exact same data schema, guaranteeing a non-crashing viva demonstration.'
    },
    {
      q: 'How does doctor consultation completion transition to other departments?',
      a: 'When a doctor marks consultation complete, the visit state transitions to "Completed" and automatically notifies the patient to proceed to Pharmacy or Billing, maintaining a unified patient journey.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
          Academic System Specification
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          System Architecture & Relational Database Design
        </h1>
        <p className="text-slate-600 text-sm">
          Detailed technical reference matching PPT Slides 10, 12, 13 & 16 for Hindusthan College of Engineering and Technology.
        </p>
      </div>

      {/* 3-Tier System Architecture (PPT Slide 10) */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <Layers className="w-6 h-6 text-sky-600" />
            <h2 className="text-xl font-extrabold text-slate-900">Three-Tier Architecture Flow</h2>
          </div>
          <span className="text-xs text-slate-400 font-mono">PPT Slide 10 Reference</span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Tier 1: Patient Layer */}
          <div className="bg-sky-50/50 rounded-2xl p-6 border border-sky-100 space-y-3">
            <div className="flex items-center gap-2 text-sky-800 font-bold text-sm">
              <Smartphone className="w-5 h-5 text-sky-600" />
              <span>1. Patient Touchpoint Layer</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Touchpoints where patients initiate contact and receive digital queue tokens:
            </p>
            <ul className="text-xs space-y-1.5 text-slate-700 font-medium">
              <li>• Patient Self-Check-in Kiosk</li>
              <li>• Responsive Web Portal</li>
              <li>• Mobile Token Display & QR Scan</li>
              <li>• Live Token Stepper Indicator</li>
            </ul>
          </div>

          {/* Tier 2: Core Engine */}
          <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100 space-y-3">
            <div className="flex items-center gap-2 text-indigo-900 font-bold text-sm">
              <Server className="w-5 h-5 text-indigo-600" />
              <span>2. SmartFlow Core Engine</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              High-throughput backend coordinating queue events, tokens, and storage:
            </p>
            <ul className="text-xs space-y-1.5 text-slate-700 font-medium">
              <li>• Node.js & Express REST API Server</li>
              <li>• Dynamic FIFO Queue Engine & Estimator</li>
              <li>• MySQL 8.0 Relational Database</li>
              <li>• In-App Event & Alert Dispatcher</li>
            </ul>
          </div>

          {/* Tier 3: Hospital Staff Layer */}
          <div className="bg-teal-50/50 rounded-2xl p-6 border border-teal-100 space-y-3">
            <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
              <Laptop className="w-5 h-5 text-teal-600" />
              <span>3. Hospital Staff Layer</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Specialized control centers for clinical operations and administration:
            </p>
            <ul className="text-xs space-y-1.5 text-slate-700 font-medium">
              <li>• Doctor Consultation Station (Call Next)</li>
              <li>• Admin Executive Analytics Dashboard</li>
              <li>• Department Workload Monitor</li>
              <li>• Waiting Hall Public Display Board</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Database Design Explorer (PPT Slide 16) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Database className="w-6 h-6 text-sky-600" />
            <h2 className="text-xl font-extrabold text-slate-900">Six Core Relational Database Entities</h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">schema.sql & seed.sql</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {schemaEntities.map((ent) => (
            <div key={ent.name} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="font-extrabold text-slate-900 font-mono text-sm">{ent.name}</span>
                <span className="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded font-mono">
                  {ent.pk}
                </span>
              </div>

              <div className="space-y-1 text-xs">
                {ent.fields.map((f, i) => (
                  <div key={i} className="text-slate-600 font-mono text-[11px] py-0.5 flex items-center gap-1.5">
                    <span className="text-slate-300">•</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                <strong className="text-slate-600">Relationships:</strong> {ent.relations}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Viva Defense Q&A for the Student */}
      <div className="bg-slate-900 text-slate-100 rounded-3xl p-8 shadow-xl space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
          <HelpCircle className="w-6 h-6 text-sky-400" />
          <div>
            <h3 className="text-xl font-bold text-white">College Viva & Project Review Q&A</h3>
            <p className="text-xs text-slate-400">Common questions asked by faculty examiners during project viva voce.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {vivaQuestions.map((vq, idx) => (
            <div key={idx} className="bg-slate-800/70 p-5 rounded-2xl border border-slate-700/60 space-y-2">
              <h4 className="font-bold text-sky-300 text-xs flex items-start gap-2">
                <span>Q{idx + 1}:</span>
                <span>{vq.q}</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed pl-6">
                {vq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
