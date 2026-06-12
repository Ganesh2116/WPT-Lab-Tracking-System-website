import React, { useState, useEffect } from 'react';
import API from '../services/api';

const Dashboard = ({ role, studentId }) => {
  // Stats for overall dashboard
  const [stats, setStats] = useState({ totalStudents: 0 });
  const [topPerformersList, setTopPerformersList] = useState([]); // all overall top performers (ties)

  const [avgData, setAvgData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [studentsData, setStudentsData] = useState([]);
  const [branchWiseTopPerformers, setBranchWiseTopPerformers] = useState([]); // per‑team top performers (ties)

  // Team dropdown
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState('All');

  // Average Marks Display
  const [averageMarks, setAverageMarks] = useState(0);

  // Team‑wise statistics
  const [branchStats, setBranchStats] = useState({
    studentCounts: [],
    averageMarks: [],
    topPerformers: []
  });

  // Fetch all data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          studentsRes,
          avgRes,
          topRes,
          activitiesRes,
          branchCountsRes,
          branchAvgRes,
          branchTopRes
        ] = await Promise.all([
          API.get('/students'),
          API.get('/analytics/average'),
          API.get('/analytics/top-performers'),
          API.get('/activities'),
          API.get('/analytics/student-counts-by-branch'),
          API.get('/analytics/average-by-branch'),
          API.get('/analytics/top-performers-by-branch')
        ]);

        const avgMarksData = avgRes.data || [];
        setAvgData(avgMarksData);
        setStudentsData(studentsRes.data || []);

        // Extract unique team names
        const uniqueDepartments = [
          ...new Set([
            ...(branchCountsRes.data || []).map(item => item.branch),
            ...(branchAvgRes.data || []).map(item => item.branch),
            ...(branchTopRes.data || []).map(item => item.branch)
          ])
        ].filter(Boolean);
        setDepartments(uniqueDepartments);

        // Set team‑wise statistics
        setBranchStats({
          studentCounts: branchCountsRes.data || [],
          averageMarks: branchAvgRes.data || [],
          topPerformers: branchTopRes.data || []
        });

        // Overall average (from test averages)
        const overallAvg =
          avgMarksData.reduce((acc, item) => acc + Number(item.avg_marks || 0), 0) /
          (avgMarksData.length || 1);
        setAverageMarks(overallAvg);

        // Overall stats
        setStats({ totalStudents: studentsRes.data.length || 0 });
        setTopPerformersList(topRes.data || []);   // all students with highest avg

        setBranchWiseTopPerformers(branchTopRes.data || []);
        setRecentActivities(activitiesRes.data || []);
      } catch (err) {
        console.error('Dashboard API Error:', err);
      }
    };
    fetchData();
  }, []);

  // Handle team change for average marks display
  useEffect(() => {
    if (selectedDept === 'All') {
      const overallAvg =
        avgData.reduce((acc, item) => acc + Number(item.avg_marks || 0), 0) /
        (avgData.length || 1);
      setAverageMarks(overallAvg);
    } else {
      const teamData = branchStats.averageMarks.find(
        item => item.branch === selectedDept
      );
      const teamAvg = teamData ? Number(teamData.avg_percentage) : 0;
      setAverageMarks(teamAvg);
    }
  }, [selectedDept, avgData, branchStats.averageMarks]);

  // Helper: student count for selected team
  const getFilteredStudentCount = () => {
    if (selectedDept === 'All') return stats.totalStudents;
    const branchCount = branchStats.studentCounts.find(
      item => item.branch === selectedDept
    );
    return branchCount ? branchCount.count : 0;
  };

  return (
    <div>
      <h2>Lab Shilbhushan Sir's Dashboard</h2>
      <p>Welcome back, {role === 'instructor' ? 'Admin' : 'Student'}</p>

      {/* ======================= */}
      {/* TEAM FILTER */}
      {/* ======================= */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
          <label style={{ fontWeight: 'bold' }}>Filter by Team:</label>
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            style={{
              padding: '8px 15px',
              borderRadius: '5px',
              border: '1px solid #ddd',
              minWidth: '150px'
            }}
          >
            <option value="All">All Teams</option>
            {departments.map((dept, index) => (
              <option key={index} value={dept}>{dept}</option>
            ))}
          </select>
          {selectedDept !== 'All' && (
            <span style={{ color: '#7f8c8d' }}>
              Showing data for <strong>{selectedDept}</strong> team
            </span>
          )}
        </div>
      </div>

      {/* ======================= */}
      {/* STATS CARDS */}
      {/* ======================= */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
        {/* TOTAL MEMBERS */}
        <div className="card" style={{ flex: 1, minWidth: '250px' }}>
          <h3>Total Team Members</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>
            {getFilteredStudentCount()}
          </p>
          {selectedDept !== 'All' && (
            <small style={{ color: '#7f8c8d' }}>
              out of {stats.totalStudents} total members
            </small>
          )}
        </div>

        {/* TEAM PERFORMANCE */}
        <div className="card" style={{ flex: 1, minWidth: '250px' }}>
          <h3>Team Performance</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60' }}>
            {Number(averageMarks || 0).toFixed(2)}%
          </p>
          <small>
            {selectedDept === 'All' ? 'Overall Team' : selectedDept} performance
          </small>
        </div>

        {/* TOP PERFORMER – handles ties */}
        <div className="card" style={{ flex: 1, minWidth: '250px' }}>
          <h3>Top Performer</h3>
          {selectedDept === 'All' ? (
            // Overall top performers (ties)
            topPerformersList.length > 0 ? (
              <>
                {topPerformersList.map((performer, idx) => (
                  <div key={idx} style={{ marginBottom: '8px' }}>
                    <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#f39c12', margin: 0 }}>
                      {performer.name}
                    </p>
                    <small style={{ display: 'block' }}>
                      {Number(performer.avg_percentage || 0).toFixed(2)}% average
                      {performer.branch && ` (${performer.branch})`}
                    </small>
                  </div>
                ))}
              </>
            ) : (
              <p>N/A</p>
            )
          ) : (
            // Per‑team top performers (ties)
            (() => {
              const teamTop = branchWiseTopPerformers.filter(
                t => t.branch === selectedDept
              );
              return teamTop.length > 0 ? (
                <>
                  {teamTop.map((performer, idx) => (
                    <div key={idx} style={{ marginBottom: '8px' }}>
                      <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#f39c12', margin: 0 }}>
                        {performer.name}
                      </p>
                      <small>
                        {Number(performer.avg_percentage || 0).toFixed(2)}% average in {selectedDept}
                      </small>
                    </div>
                  ))}
                </>
              ) : (
                <p>N/A</p>
              );
            })()
          )}
        </div>
      </div>

      {/* ======================= */}
      {/* TEAM BREAKDOWN TABLE */}
      {/* ======================= */}
      {selectedDept === 'All' && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3>📊 Lab Shilbhushan Sir's Team Breakdown</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#34495e', color: 'white' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Team Name</th>
                  <th style={{ padding: '12px', textAlign: 'center' }}>Team Members</th>
                  <th style={{ padding: '12px', textAlign: 'center' }}>Avg Marks</th>
                  <th style={{ padding: '12px', textAlign: 'center' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Team Top Performer(s)</th>
                  <th style={{ padding: '12px', textAlign: 'center' }}>Score</th>
                </tr>
              </thead>
              <tbody>
                {branchStats.studentCounts.map((branch) => {
                  const avgMarks = branchStats.averageMarks.find(
                    a => a.branch === branch.branch
                  );
                  const allTopForBranch = branchWiseTopPerformers.filter(
                    t => t.branch === branch.branch
                  );
                  const avgPercentage = avgMarks ? parseFloat(avgMarks.avg_percentage) : 0;
                  const statusColor = avgPercentage >= 75 ? '#27ae60' : avgPercentage >= 50 ? '#f39c12' : '#e74c3c';
                  const statusText = avgPercentage >= 75 ? 'Excellent' : avgPercentage >= 50 ? 'Average' : 'Needs Improvement';

                  return (
                    <tr key={branch.branch} style={{ borderBottom: '1px solid #ecf0f1' }}>
                      <td style={{ padding: '10px', fontWeight: 'bold' }}>{branch.branch}</td>
                      <td style={{ padding: '10px', textAlign: 'center' }}>{branch.count}</td>
                      <td style={{ padding: '10px', textAlign: 'center', color: statusColor, fontWeight: 'bold' }}>
                        {avgPercentage.toFixed(2)}%
                      </td>
                      <td style={{ padding: '10px', textAlign: 'center' }}>
                        <span style={{ background: statusColor, color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '12px' }}>
                          {statusText}
                        </span>
                      </td>
                      {/* Team Top Performer(s) – list all tied top performers */}
                      <td style={{ padding: '10px' }}>
                        {allTopForBranch.length > 0 ? (
                          <ul style={{ margin: 0, paddingLeft: '16px' }}>
                            {allTopForBranch.map(t => <li key={t.id}>{t.name}</li>)}
                          </ul>
                        ) : 'N/A'}
                      </td>
                      {/* Score column – indicate ties */}
                      <td style={{ padding: '10px', textAlign: 'center', fontWeight: 'bold' }}>
                        {allTopForBranch.length > 0 ? (
                          `${parseFloat(allTopForBranch[0].avg_percentage).toFixed(2)}%${allTopForBranch.length > 1 ? ` (${allTopForBranch.length} tied)` : ''}`
                        ) : 'N/A'}
                      </td>
                    </tr>
                  );
                })}
                {branchStats.studentCounts.length === 0 && (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                      No team data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================= */}
      {/* TEAM PERFORMANCE BARS */}
      {/* ======================= */}
      {selectedDept === 'All' && branchStats.averageMarks.length > 0 && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3>📈 Lab Shilbhushan Sir's Team Performance</h3>
          {branchStats.averageMarks.map(branch => {
            const percentage = parseFloat(branch.avg_percentage);
            const barColor = percentage >= 75 ? '#27ae60' : percentage >= 50 ? '#f39c12' : '#e74c3c';
            return (
              <div key={branch.branch} style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <strong>{branch.branch}</strong>
                  <span style={{ fontWeight: 'bold', color: barColor }}>{percentage.toFixed(2)}%</span>
                </div>
                <div style={{ background: '#ecf0f1', borderRadius: '10px', overflow: 'hidden', height: '35px' }}>
                  <div style={{
                    width: `${percentage}%`,
                    background: barColor,
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: '10px',
                    color: 'white',
                    fontWeight: 'bold',
                    transition: 'width 0.5s ease'
                  }}>
                    {percentage >= 25 && `${percentage.toFixed(0)}%`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ======================= */}
      {/* RECENT ACTIVITY */}
      {/* ======================= */}
      <div className="card">
        <h3>🔄 Recent Activity</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#34495e', color: 'white' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Activity</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Details</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {recentActivities.length > 0 ? (
                recentActivities.map((act) => (
                  <tr key={act.id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                    <td style={{ padding: '10px' }}>{act.action}</td>
                    <td style={{ padding: '10px' }}>{act.details}</td>
                    <td style={{ padding: '10px' }}>
                      {act.created_at ? new Date(act.created_at).toLocaleString() : 'N/A'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>
                    No recent activity
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;