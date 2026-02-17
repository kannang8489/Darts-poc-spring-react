import React, { useState, useEffect } from 'react';
import { getHello } from '../services/api';
import { LoadingSpinner, ErrorMessage, SuccessMessage } from '../components/common/UI';

export const HomePage = () => {
  const [helloData, setHelloData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHello();
  }, []);

  const fetchHello = async () => {
    try {
      setLoading(true);
      const response = await getHello();
      setHelloData(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load hello message');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome</h2>
        <p className="text-gray-600">Enterprise Spring Boot + React Dashboard Application</p>
      </div>

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingSpinner />
      ) : helloData ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-8 bg-gradient-to-br from-blue-50 to-indigo-50">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {helloData.message}
            </h3>
            <p className="text-gray-600 mb-4">
              This is a modern, enterprise-level application built with:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✅ Spring Boot 3.2.1 (Latest)</li>
              <li>✅ React 18.2 (Latest)</li>
              <li>✅ SQLite Database</li>
              <li>✅ Tailwind CSS for Modern UI</li>
              <li>✅ RESTful API Architecture</li>
              <li>✅ Enterprise Project Structure</li>
            </ul>
          </div>

          <div className="card p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Application Status</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="inline-block w-4 h-4 bg-green-500 rounded-full mr-3"></span>
                <span className="text-gray-700">{helloData.status}</span>
              </div>
              <div className="mt-6">
                <p className="text-sm text-gray-600 mb-2">Backend API:</p>
                <p className="text-lg font-mono bg-gray-100 p-2 rounded text-gray-900">
                  http://localhost:8080/api
                </p>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Frontend:</p>
                <p className="text-lg font-mono bg-gray-100 p-2 rounded text-gray-900">
                  http://localhost:3000
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 text-center">
          <div className="text-4xl mb-3">🏗️</div>
          <h4 className="font-bold text-gray-900 mb-2">Enterprise Architecture</h4>
          <p className="text-sm text-gray-600">
            Fully scalable and maintainable project structure
          </p>
        </div>
        <div className="card p-6 text-center">
          <div className="text-4xl mb-3">⚡</div>
          <h4 className="font-bold text-gray-900 mb-2">Modern Stack</h4>
          <p className="text-sm text-gray-600">
            Using latest versions of Spring Boot and React
          </p>
        </div>
        <div className="card p-6 text-center">
          <div className="text-4xl mb-3">🎨</div>
          <h4 className="font-bold text-gray-900 mb-2">Beautiful UI</h4>
          <p className="text-sm text-gray-600">
            Responsive design with Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
};
