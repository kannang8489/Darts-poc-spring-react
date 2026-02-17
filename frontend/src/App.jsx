import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar, Header } from './components/common/UI';
import { HomePage } from './pages/Home';
import { DashboardPage } from './pages/Dashboard';
import { MessagesPage } from './pages/Messages';
import { WelcomePage } from './pages/Welcome';
import { LoginPage } from './pages/Login';
import SponsorLogin from './pages/SponsorLogin';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <Router>
      {window.location.pathname === '/SponsorLogin' ? (
        <Routes>
          <Route path="/SponsorLogin" element={<SponsorLogin />} />
        </Routes>
      ) : (
        <div className="flex h-screen bg-gray-50">
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden">
            <Header title="Dashboard Application" />
            <main className="flex-1 overflow-auto">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/welcome" element={<WelcomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/messages" element={<MessagesPage />} />
                <Route path="/about" element={
                  <div className="p-8">
                    <h2 className="text-3xl font-bold mb-4">About</h2>
                    <div className="card p-6">
                      <p className="text-gray-700 mb-4">
                        Enterprise Spring Boot + React Dashboard Application
                      </p>
                      <p className="text-gray-600 mb-4">
                        Version: 1.0.0
                      </p>
                      <h3 className="font-bold text-gray-900 mb-2">Technologies:</h3>
                      <ul className="list-disc list-inside text-gray-700">
                        <li>Spring Boot 3.2.1</li>
                        <li>React 18.2</li>
                        <li>SQLite</li>
                        <li>Tailwind CSS</li>
                        <li>Vite</li>
                      </ul>
                    </div>
                  </div>
                } />
              </Routes>
            </main>
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;
