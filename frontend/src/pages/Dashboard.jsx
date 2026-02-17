import React, { useState, useEffect } from 'react';
import { getDashboardStats, getMessages } from '../services/api';
import { StatCard, LoadingSpinner, ErrorMessage } from '../components/common/UI';

export const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [messageCount, setMessageCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsResponse, messagesResponse] = await Promise.all([
        getDashboardStats(),
        getMessages()
      ]);

      setStats(statsResponse.data.data);
      setMessageCount(messagesResponse.data.data.length);
      setError(null);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Welcome to your application dashboard</p>
      </div>

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingSpinner />
      ) : stats ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon="📧"
            title="Total Messages"
            value={stats.totalMessages || 0}
            color="blue"
          />
          <StatCard
            icon="👥"
            title="Total Users"
            value={stats.totalUsers || 0}
            color="green"
          />
          <StatCard
            icon="🔗"
            title="Active Connections"
            value={stats.activeConnections || 0}
            color="purple"
          />
          <StatCard
            icon="💚"
            title="System Health"
            value={stats.systemHealth || 'N/A'}
            color="orange"
          />
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Uptime</h3>
          <p className="text-4xl font-bold text-green-600">{stats?.uptime || 'N/A'}</p>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Message Count</h3>
          <p className="text-4xl font-bold text-blue-600">{messageCount}</p>
        </div>
      </div>
    </div>
  );
};
