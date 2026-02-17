import React, { useState, useEffect } from 'react';
import { getUsername } from '../services/api';
import { LoadingSpinner, ErrorMessage } from '../components/common/UI';

export const WelcomePage = () => {
  const [username, setUsername] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsername();
  }, []);

  const fetchUsername = async () => {
    try {
      setLoading(true);
      const response = await getUsername();
      setUsername(response.data);
      console.log('Username fetched:', response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load username');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Welcome</h2>
        <p className="text-gray-600">Spring Boot + React Application</p>
      </div>

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="card p-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-600 mb-4">
              Welcome, {username}!
            </h3>
            <p className="text-xl text-gray-700 mb-8">
              You have successfully connected to the Spring Boot backend.
            </p>
            <div className="flex justify-center">
              <div className="bg-blue-100 border border-blue-400 text-blue-700 px-6 py-4 rounded-lg">
                <p className="font-semibold">Application is running successfully!</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
