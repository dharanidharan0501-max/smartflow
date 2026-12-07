// CSV Export utility for SmartFlow Hospital Reports

export function exportQueueToCSV(queueData, filename = 'smartflow_patient_queue_report.csv') {
  if (!queueData || !queueData.length) {
    alert('No data available to export.');
    return;
  }

  const headers = [
    'Token Number',
    'Patient Name',
    'Age',
    'Gender',
    'Contact Number',
    'Department',
    'Assigned Doctor',
    'Queue Position',
    'Est. Wait Time (mins)',
    'Priority',
    'Status',
    'Visit Reason',
    'Check-in Time'
  ];

  const rows = queueData.map(item => [
    `"${item.token_number || ''}"`,
    `"${item.patient_name || ''}"`,
    item.patient_age || '',
    `"${item.patient_gender || ''}"`,
    `"${item.patient_contact || ''}"`,
    `"${item.department_name || ''}"`,
    `"${item.doctor_name || ''}"`,
    item.position ?? 0,
    item.est_wait_time ?? 0,
    `"${item.priority || 'Normal'}"`,
    `"${item.status || ''}"`,
    `"${(item.visit_reason || '').replace(/"/g, '""')}"`,
    `"${item.check_in_time || ''}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
