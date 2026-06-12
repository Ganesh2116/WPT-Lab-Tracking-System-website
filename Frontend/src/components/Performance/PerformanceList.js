import React, { useState, useEffect } from 'react';
import API from '../../services/api';

const PerformanceList = ({ role, studentId }) => {
  const [results, setResults] = useState([]);
  const [search, setSearch] = useState('');
  const [testType, setTestType] = useState('');

  useEffect(() => {
    const fetchResults = async () => {
      let url = '/results';
      const params = {};
      if (role === 'student' && studentId) {
        url = `/results/student/${studentId}`;
      } else {
        if (search) params.student_name = search;
        if (testType) params.test_type = testType;
      }
      const res = await API.get(url, { params });
      setResults(res.data);
    };
    fetchResults();
  }, [role, studentId, search, testType]);

  return (
    <div>
      {role === 'instructor' && (
        <div style={{ marginBottom: '20px' }}>
          <input type="text" placeholder="Search by student name" value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: '300px', marginRight: '10px' }} />
          <select value={testType} onChange={(e) => setTestType(e.target.value)}>
            <option value="">All Test Types</option>
            <option value="Normal">Normal</option><option value="Apti">Apti</option><option value="Pair">Pair</option>
          </select>
        </div>
      )}
      <div className="card">
        <h3>Performance Records</h3>
        <table>
          <thead><tr><th>Student</th><th>Test</th><th>Marks</th><th>Percentage</th><th>Time Taken (sec)</th><th>Date</th></tr></thead>
          <tbody>
            {results.map(r => {
              const percentage = (r.marks_obtained / r.total_marks * 100).toFixed(2);
              return (
                <tr key={r.id}>
                  <td>{r.student_name || r.student_id}</td>
                  <td>{r.test_name}</td>
                  <td>{r.marks_obtained}/{r.total_marks}</td>
                  <td>{percentage}%</td>
                  <td>{r.time_taken}</td>
                  <td>{new Date(r.date_taken).toLocaleDateString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PerformanceList;