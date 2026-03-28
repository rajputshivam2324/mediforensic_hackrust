import React from 'react';
import { User } from 'lucide-react';

function PatientSelector({ patients, selectedId, onChange }) {
  if (patients.length === 0) return <div>Loading patients...</div>;

  const selectedPatient = patients.find(p => p.patient_id === selectedId);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
        <User size={18} />
        <h3 style={{ fontSize: '0.875rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Select Patient Context
        </h3>
      </div>
      
      <select 
        value={selectedId} 
        onChange={(e) => onChange(e.target.value)}
      >
        {patients.map(p => (
          <option key={p.patient_id} value={p.patient_id}>
            {p.name} (Age {p.age}) - {p.patient_id}
          </option>
        ))}
      </select>
    </div>
  );
}

export default PatientSelector;
