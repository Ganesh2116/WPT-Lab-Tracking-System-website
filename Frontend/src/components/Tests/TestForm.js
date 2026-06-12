import React, { useState } from 'react';
import API from '../../services/api';

const TestForm = ({ test, onClose }) => {
  const [formData, setFormData] = useState({
    name: test?.name || '',
    test_type: test?.test_type || 'Normal',
    date: test?.date ? test.date.slice(0,10) : '',
    total_marks: test?.total_marks || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (test) {
      await API.put(`/tests/${test.id}`, formData);
    } else {
      await API.post('/tests', formData);
    }
    onClose();
  };

  return (
    <div className="card" style={{ position: 'fixed', top: '20%', left: '30%', width: '40%', zIndex: 1000, background: 'white' }}>
      <h3>{test ? 'Edit Test' : 'Add Test'}</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Test Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
        <select value={formData.test_type} onChange={(e) => setFormData({...formData, test_type: e.target.value})}>
          <option>Normal</option><option>Apti</option><option>Pair</option>
        </select>
        <input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
        <input type="number" placeholder="Total Marks" value={formData.total_marks} onChange={(e) => setFormData({...formData, total_marks: e.target.value})} required />
        <button type="submit" className="btn btn-primary">Save Test</button>
        <button type="button" className="btn" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
};

export default TestForm;