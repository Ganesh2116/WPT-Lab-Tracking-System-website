import React, { useState, useEffect } from 'react';
import { CSVLink } from 'react-csv';
import API from '../../services/api';

const ExportReports = () => {
  const [students, setStudents] = useState([]);
  const [tests, setTests] = useState([]);
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const studentsRes = await API.get('/students');
      const testsRes = await API.get('/tests');
      const resultsRes = await API.get('/results');
      setStudents(studentsRes.data);
      setTests(testsRes.data);
      setResults(resultsRes.data);
    };
    fetchData();
  }, []);

  const studentCsvData = students.map(s => ({ Name: s.name, Roll: s.roll_number, Email: s.email, Branch: s.branch }));
  const testCsvData = tests.map(t => ({ Name: t.name, Type: t.test_type, Date: t.date, TotalMarks: t.total_marks }));
  const resultCsvData = results.map(r => ({ Student: r.student_name, Test: r.test_name, Marks: r.marks_obtained, Percentage: (r.marks_obtained/r.total_marks*100).toFixed(2), TimeTaken: r.time_taken }));

  return (
    <div className="card">
      <h3>Export Reports</h3>
      <div style={{ display: 'flex', gap: '20px' }}>
        <CSVLink data={studentCsvData} filename="students.csv" className="btn btn-primary">Export Students (CSV)</CSVLink>
        <CSVLink data={testCsvData} filename="tests.csv" className="btn btn-primary">Export Tests (CSV)</CSVLink>
        <CSVLink data={resultCsvData} filename="performance.csv" className="btn btn-primary">Export Performance (CSV)</CSVLink>
      </div>
    </div>
  );
};

export default ExportReports;