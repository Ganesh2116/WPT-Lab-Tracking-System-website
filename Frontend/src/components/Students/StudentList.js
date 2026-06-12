import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import StudentForm from './StudentForm';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [branches, setBranches] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    const params = { search, branch: branchFilter };
    const res = await API.get('/students', { params });
    setStudents(res.data);
  };

  const fetchBranches = async () => {
    const res = await API.get('/students/branches');
    setBranches(res.data);
  };

  useEffect(() => {
    fetchStudents();
    fetchBranches();
  }, [search, branchFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('Delete student?')) {
      await API.delete(`/students/${id}`);
      fetchStudents();
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <input type="text" placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: '300px' }} />
        <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
          <option value="all">All Branches</option>
          {branches.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
        <button className="btn btn-primary" onClick={() => { setEditingStudent(null); setShowForm(true); }}>Add Student</button>
      </div>
      <div className="card">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Branch</th><th>Action</th></tr></thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.roll_number}</td><td>{s.name}</td><td>{s.email}</td><td>{s.branch}</td>
                <td>
                  <button className="btn" style={{ background: '#f39c12', marginRight: '5px' }} onClick={() => { setEditingStudent(s); setShowForm(true); }}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showForm && <StudentForm student={editingStudent} onClose={() => { setShowForm(false); fetchStudents(); }} />}
    </div>
  );
};

export default StudentList;