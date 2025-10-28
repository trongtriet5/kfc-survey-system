'use client';

import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    surveys: 0,
    responses: 0,
    templates: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const [usersRes, surveysRes, responsesRes, templatesRes] = await Promise.all([
        fetch('http://localhost:5000/api/users', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('http://localhost:5000/api/surveys', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('http://localhost:5000/api/responses', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('http://localhost:5000/api/templates', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const [users, surveys, responses, templates] = await Promise.all([
        usersRes.json(),
        surveysRes.json(),
        responsesRes.json(),
        templatesRes.json(),
      ]);

      setStats({
        users: users.length,
        surveys: surveys.length,
        responses: responses.length,
        templates: templates.length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>Dashboard</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '40px',
      }}>
        <div className="card">
          <h3 style={{ color: '#6c757d', marginBottom: '10px' }}>Total Users</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#0070f3' }}>
            {stats.users}
          </p>
        </div>

        <div className="card">
          <h3 style={{ color: '#6c757d', marginBottom: '10px' }}>Total Surveys</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#0070f3' }}>
            {stats.surveys}
          </p>
        </div>

        <div className="card">
          <h3 style={{ color: '#6c757d', marginBottom: '10px' }}>Total Responses</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#0070f3' }}>
            {stats.responses}
          </p>
        </div>

        <div className="card">
          <h3 style={{ color: '#6c757d', marginBottom: '10px' }}>Email Templates</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#0070f3' }}>
            {stats.templates}
          </p>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <a href="/admin/users" className="btn btn-primary">Manage Users</a>
          <a href="/admin/surveys" className="btn btn-primary">Manage Surveys</a>
          <a href="/admin/templates" className="btn btn-primary">Manage Templates</a>
        </div>
      </div>
    </div>
  );
}

