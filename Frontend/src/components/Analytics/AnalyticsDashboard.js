import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
import API from '../../services/api';

Chart.register(...registerables);

const AnalyticsDashboard = ({ role, studentId }) => {
  const [avgData, setAvgData] = useState([]);
  const [topPerformers, setTopPerformers] = useState([]);
  const [branchComparison, setBranchComparison] = useState([]);
  const [selectedTest, setSelectedTest] = useState('');
  const [tests, setTests] = useState([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const avgRes = await API.get('/analytics/average');
        const topRes = await API.get('/analytics/top-performers');

        setAvgData(avgRes.data || []);
        setTopPerformers(topRes.data || []);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      }
    };

    const fetchTests = async () => {
      try {
        const testsRes = await API.get('/tests');
        setTests(testsRes.data || []);
      } catch (error) {
        console.error('Error fetching tests:', error);
      }
    };

    fetchAnalytics();
    fetchTests();
  }, []);

  useEffect(() => {
    const fetchBranchComp = async () => {
      try {
        const params = selectedTest
          ? { testId: selectedTest }
          : {};

        const res = await API.get(
          '/analytics/branch-comparison',
          { params }
        );

        setBranchComparison(res.data || []);
      } catch (error) {
        console.error('Error fetching branch comparison:', error);
      }
    };

    fetchBranchComp();
  }, [selectedTest]);

  const chartData = {
    labels: branchComparison.map((b) => b.branch),
    datasets: [
      {
        label: 'Average Percentage',
        data: branchComparison.map(
          (b) => Number(b.avg_percentage) || 0
        ),
        backgroundColor: '#3498db',
      },
    ],
  };

  return (
    <div>
      {/* Average Marks Section */}
      <div className="card">
        <h3>Average Marks per Test</h3>

        <table>
          <thead>
            <tr>
              <th>Test</th>
              <th>Average Marks</th>
              <th>Total Marks</th>
            </tr>
          </thead>

          <tbody>
            {avgData.length > 0 ? (
              avgData.map((t) => (
                <tr key={t.id}>
                  <td>{t.name}</td>

                  <td>
                    {!isNaN(t.avg_marks)
                      ? Number(t.avg_marks).toFixed(2)
                      : 'N/A'}
                  </td>

                  <td>{t.total_marks}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">No data available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Top Performers Section */}
      <div className="card">
        <h3>Top Performers (Overall)</h3>

        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Branch</th>
              <th>Avg Percentage</th>
            </tr>
          </thead>

          <tbody>
            {topPerformers.length > 0 ? (
              topPerformers.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>

                  <td>{s.branch}</td>

                  <td>
                    {!isNaN(s.avg_percentage)
                      ? Number(s.avg_percentage).toFixed(2)
                      : '0.00'}
                    %
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">No performers found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Branch Comparison Chart */}
      <div className="card">
        <h3>Group Performance Comparison</h3>

        <select
          value={selectedTest}
          onChange={(e) => setSelectedTest(e.target.value)}
        >
          <option value="">All Tests</option>

          {tests.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        <div style={{ marginTop: '20px' }}>
          <Bar data={chartData} />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;