import React from 'react';

export const Header = ({ title }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export const Sidebar = () => {
  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-8">Dashboard</h2>
        <nav className="space-y-4">
          <a href="/" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
            🏠 Home
          </a>
          <a href="/welcome" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
            👋 Welcome
          </a>
          <a href="/dashboard" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
            📊 Dashboard
          </a>
          <a href="/messages" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
            💬 Messages
          </a>
          <a href="/about" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
            ℹ️ About
          </a>
          <a href="/login" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
            🔐 Login
          </a>
        </nav>
      </div>
    </aside>
  );
};

export const StatCard = ({ icon, title, value, color }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
  };

  return (
    <div className="stat-card">
      <div className="flex items-center">
        <div className={`text-4xl mr-4 ${colorClasses[color] || colorClasses.blue} p-3 rounded-lg`}>
          {icon}
        </div>
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
};

export const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
};

export const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
      <p className="font-medium">Error</p>
      <p className="text-sm">{message}</p>
    </div>
  );
};

export const SuccessMessage = ({ message }) => {
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-700">
      <p className="font-medium">Success</p>
      <p className="text-sm">{message}</p>
    </div>
  );
};
