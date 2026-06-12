import React, { useState } from 'react';
import API from '../../services/api';

const StudentForm = ({ student, onClose }) => {
  const [formData, setFormData] = useState({
    name: student?.name || '',
    roll_number: student?.roll_number || '',
    email: student?.email || '',
    phone: student?.phone || '',
    branch: student?.branch || 'Breakout Team A'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (student) {
      await API.put(`/students/${student.id}`, formData);
    } else {
      await API.post('/students', formData);
    }
    onClose();
  };

  return (
    <div className="card" style={{ position: 'fixed', top: '20%', left: '30%', width: '40%', zIndex: 1000, background: 'white' }}>
      <h3>{student ? 'Edit Student' : 'Add Student'}</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
        <input type="text" placeholder="Roll Number" value={formData.roll_number} onChange={(e) => setFormData({...formData, roll_number: e.target.value})} required />
        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
        <input type="text" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
        <select value={formData.branch} onChange={(e) => setFormData({...formData, branch: e.target.value})}>
          <option>Breakout Team A</option><option>Breakout Team B</option><option>Breakout Team C</option><option>Breakout Team D</option><option>Breakout Team E</option>
        </select>
        <button type="submit" className="btn btn-primary">Save Student</button>
        <button type="button" className="btn" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
};

export default StudentForm;