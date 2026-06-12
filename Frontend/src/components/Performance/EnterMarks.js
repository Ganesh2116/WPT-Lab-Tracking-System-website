import React, { useState, useEffect } from 'react';
import API from '../../services/api';

const EnterMarks = () => {
  const [students, setStudents] = useState([]);
  const [tests, setTests] = useState([]);
  const [form, setForm] = useState({ student_id: '', test_id: '', marks_obtained: '', time_taken: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const studentsRes = await API.get('/students');
      const testsRes = await API.get('/tests');
      setStudents(studentsRes.data);
      setTests(testsRes.data);
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/results', form);
      setMessage('Marks saved successfully!');
      setForm({ student_id: '', test_id: '', marks_obtained: '', time_taken: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Error saving marks');
    }
  };

  return (
    <div className="card">
      <h3>Enter Marks & Time Taken</h3>
      <form onSubmit={handleSubmit}>
        <select value={form.student_id} onChange={(e) => setForm({...form, student_id: e.target.value})} required>
          <option value="">Select Student</option>
          {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.roll_number})</option>)}
        </select>
        <select value={form.test_id} onChange={(e) => setForm({...form, test_id: e.target.value})} required>
          <option value="">Select Test</option>
          {tests.map(t => <option key={t.id} value={t.id}>{t.name} ({t.test_type})</option>)}
        </select>
        <input type="number" step="0.01" placeholder="Marks Obtained" value={form.marks_obtained} onChange={(e) => setForm({...form, marks_obtained: e.target.value})} required />
        <input type="number" placeholder="Time Taken (seconds)" value={form.time_taken} onChange={(e) => setForm({...form, time_taken: e.target.value})} required />
        <button type="submit" className="btn btn-primary">Save Marks</button>
      </form>
      {message && <p style={{ color: 'green', marginTop: '10px' }}>{message}</p>}
    </div>
  );
};

export default EnterMarks;