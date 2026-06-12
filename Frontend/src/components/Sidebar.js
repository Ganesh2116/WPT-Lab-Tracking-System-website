import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ role, onLogout }) => {
  return (
    <div style={{ width: '250px', background: '#2c3e50', color: 'white', padding: '20px', minHeight: '100vh' }}>
      <h3>Lab Tracking</h3>
      <ul style={{ listStyle: 'none', marginTop: '30px' }}>
        <li><Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>Dashboard</Link></li>
        {role === 'instructor' && (
          <>
            <li><Link to="/students" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>Students</Link></li>
            <li><Link to="/tests" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>Tests</Link></li>
            <li><Link to="/enter-marks" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>Enter Marks</Link></li>
            <li><Link to="/reports" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>Export Reports</Link></li>
          </>
        )}
        <li><Link to="/performance" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>My Performance</Link></li>
        <li><Link to="/analytics" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>Analytics</Link></li>
        <li><button onClick={onLogout} className="btn btn-danger" style={{ marginTop: '20px', width: '100%' }}>Logout</button></li>
      </ul>
    </div>
  );
};

export default Sidebar;