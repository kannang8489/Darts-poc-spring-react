import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, getMockMessage } from '../services/api';

const SponsorLogin = () => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [backendMessage, setBackendMessage] = useState('');
  const [msgLoading, setMsgLoading] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);
    try {
      const res = await login({ username: userId, password });
      setInfo(`Welcome ${res.data.username}`);
      setTimeout(() => navigate('/welcome'), 700);
    } catch (err) {
      setError(err?.response?.data || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    setMsgLoading(true);
    getMockMessage()
      .then((res) => {
        if (mounted) setBackendMessage(res?.data?.message || '');
      })
      .catch((err) => {
        console.error('getMockMessage failed:', err);
        if (mounted) setBackendMessage(err?.response?.data?.message || err?.message || 'error fetching message');
      })
      .finally(() => {
        if (mounted) setMsgLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full" style={{ maxWidth: '65rem' }}>
        <div className="bg-white shadow sm:rounded-lg">
          <div className="border-b border-gray-200 text-white px-12 py-8">
            <div className="flex items-center gap-6">
              <div className="bg-green-900 px-4 py-3 font-bold rounded text-lg">CEI</div>
              <h2 className="text-2xl font-semibold text-gray-900">Mock login</h2>
            </div>
          </div>

          <div className="px-8 py-8">
            <p className="text-gray-600 mb-8">{msgLoading ? 'Loading...' : backendMessage}</p>

            <div className="grid grid-cols-1 gap-8 justify-items-center">
             
              <div style={{ maxWidth: '400px', width: '100%' }}>
                <form onSubmit={handleSubmit} className="space-y-4 w-full" style={{ maxWidth: '600px' }}>
                  <div>
                    <label className="text-sm text-gray-700 block mb-2">User ID</label>
                    <input
                      className="border border-gray-300 rounded px-3 py-2 w-full"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      placeholder="User ID"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-700 block mb-2">Password</label>
                    <input
                      type="password"
                      className="border border-gray-300 rounded px-3 py-2 w-full"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-4 bg-green-800 text-white px-4 py-2 rounded hover:bg-green-900 disabled:opacity-60 font-medium"
                  >
                    {loading ? 'Logging in...' : 'Login'}
                  </button>
                </form>

                {error && (
                  <div className="mt-6 border border-red-400 bg-red-50 text-red-700 p-4 rounded text-sm">
                    {error}
                  </div>
                )}

                {info && (
                  <div className="mt-6 border border-green-200 bg-green-50 text-green-700 p-4 rounded text-sm">
                    {info}
                  </div>
                )}
              </div>
            </div>

            {/* Applicants and CEI Members section */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Applicants</h4>
                <a href="#" className="text-green-700 hover:underline block text-sm">Create a User ID?</a>
                <a href="#" className="text-green-700 hover:underline block mt-2 text-sm">Forgot your password?</a>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">CEI Members</h4>
                <a href="#" className="text-green-700 hover:underline block text-sm">Forgot your password?</a>
                <a href="#" className="text-green-700 hover:underline block mt-2 text-sm">Need access to Application?</a>
              </div>
            </div>

            {/* Warning section */}
            <div className="mt-12 border border-red-400 bg-red-50 text-red-700 p-4 rounded text-sm text-center">
              * If you have previously created a User ID, please log in using that User ID.
              <br />
              Do not create a new User ID for each Login.
            </div>

            <p className="mt-6 text-center text-gray-500 text-xs">CEI hours: 6:30 AM to Midnight CST. TEST PAGE</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SponsorLogin;
