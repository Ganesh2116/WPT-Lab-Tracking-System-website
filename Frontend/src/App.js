import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './components/Login';
import Register from './components/Register';   // ✅ ADDED

import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';

import StudentList from './components/Students/StudentList';
import TestList from './components/Tests/TestList';
import EnterMarks from './components/Performance/EnterMarks';
import PerformanceList from './components/Performance/PerformanceList';
import AnalyticsDashboard from './components/Analytics/AnalyticsDashboard';
import ExportReports from './components/Reports/ExportReports';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [studentId, setStudentId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const sId = localStorage.getItem('studentId');

    if (token) {
      setIsAuthenticated(true);
      setUserRole(role);
      setStudentId(sId);
    }
  }, []);

  const handleLogin = (token, role, studentId) => {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);

    if (studentId) {
      localStorage.setItem('studentId', studentId);
    }

    setIsAuthenticated(true);
    setUserRole(role);
    setStudentId(studentId);
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setUserRole(null);
    setStudentId(null);
  };

  // 🔥 Not logged in → show auth pages
  if (!isAuthenticated) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} />

          {/* default route */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    );
  }

  // 🔐 Logged in → dashboard system
  return (
    <BrowserRouter>
      <div className="container">
        <Sidebar role={userRole} onLogout={handleLogout} />

        <div className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Dashboard role={userRole} studentId={studentId} />}
            />

            <Route
              path="/students"
              element={
                userRole === 'instructor'
                  ? <StudentList />
                  : <Navigate to="/" />
              }
            />

            <Route
              path="/tests"
              element={
                userRole === 'instructor'
                  ? <TestList />
                  : <Navigate to="/" />
              }
            />

            <Route
              path="/enter-marks"
              element={
                userRole === 'instructor'
                  ? <EnterMarks />
                  : <Navigate to="/" />
              }
            />

            <Route
              path="/performance"
              element={
                <PerformanceList role={userRole} studentId={studentId} />
              }
            />

            <Route
              path="/analytics"
              element={
                <AnalyticsDashboard role={userRole} studentId={studentId} />
              }
            />

            <Route
              path="/reports"
              element={
                userRole === 'instructor'
                  ? <ExportReports />
                  : <Navigate to="/" />
              }
            />

            {/* fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;