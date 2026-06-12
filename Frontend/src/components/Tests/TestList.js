import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import TestForm from './TestForm';

const TestList = () => {
  const [tests, setTests] = useState([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingTest, setEditingTest] = useState(null);

  const fetchTests = async () => {
    const params = { search, type: typeFilter };
    const res = await API.get('/tests', { params });
    setTests(res.data);
  };

  useEffect(() => {
    fetchTests();
  }, [search, typeFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('Delete test?')) {
      await API.delete(`/tests/${id}`);
      fetchTests();
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <input type="text" placeholder="Search tests..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: '300px' }} />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="all">All Types</option>
          <option value="Normal">Normal</option><option value="Apti">Apti</option><option value="Pair">Pair</option>
        </select>
        <button className="btn btn-primary" onClick={() => { setEditingTest(null); setShowForm(true); }}>Add Test</button>
      </div>
      <div className="card">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Test Type</th><th>Date</th><th>Total Marks</th><th>Action</th></tr></thead>
          <tbody>
            {tests.map(t => (
              <tr key={t.id}>
                <td>{t.id}</td><td>{t.name}</td><td>{t.test_type}</td><td>{new Date(t.date).toLocaleDateString()}</td><td>{t.total_marks}</td>
                <td>
                  <button className="btn" style={{ background: '#f39c12', marginRight: '5px' }} onClick={() => { setEditingTest(t); setShowForm(true); }}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(t.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showForm && <TestForm test={editingTest} onClose={() => { setShowForm(false); fetchTests(); }} />}
    </div>
  );
};

export default TestList;