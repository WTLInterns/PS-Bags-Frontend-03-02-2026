'use client';

import { useState, useEffect } from 'react';

export default function DebugAuth() {
  const [token, setToken] = useState<string>('');
  const [user, setUser] = useState<any>(null);
  const [testResult, setTestResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    setToken(storedToken || '');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Error parsing user:', e);
      }
    }
  }, []);

  const testCartEndpoint = async () => {
    setLoading(true);
    setTestResult('');
    
    try {
      const response = await fetch('http://localhost:8085/user/cart', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      const responseText = await response.text();
      console.log('Response body:', responseText);
      
      setTestResult(`Status: ${response.status}\nBody: ${responseText}`);
      
    } catch (error) {
      console.error('Test error:', error);
      setTestResult(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const decodeToken = () => {
    if (!token) return 'No token';
    
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return 'Invalid token format';
      
      const payload = JSON.parse(atob(parts[1]));
      return JSON.stringify(payload, null, 2);
    } catch (e) {
      return `Error decoding token: ${e}`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Authentication Debug</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Token Info */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Token Info</h2>
            <div className="space-y-2">
              <p><strong>Token exists:</strong> {token ? 'Yes' : 'No'}</p>
              <p><strong>Token length:</strong> {token?.length || 0}</p>
              <p><strong>Token starts with:</strong> {token?.substring(0, 50) || 'N/A'}...</p>
            </div>
          </div>

          {/* User Info */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">User Info</h2>
            <div className="space-y-2">
              <p><strong>User exists:</strong> {user ? 'Yes' : 'No'}</p>
              {user && (
                <>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                </>
              )}
            </div>
          </div>

          {/* Decoded Token */}
          <div className="bg-white p-6 rounded-lg shadow md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Decoded Token</h2>
            <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-64">
              {decodeToken()}
            </pre>
          </div>

          {/* Test Button */}
          <div className="bg-white p-6 rounded-lg shadow md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Test Cart Endpoint</h2>
            <button
              onClick={testCartEndpoint}
              disabled={loading || !token}
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
            >
              {loading ? 'Testing...' : 'Test Cart Endpoint'}
            </button>
            
            {testResult && (
              <div className="mt-4">
                <h3 className="font-semibold mb-2">Result:</h3>
                <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-64">
                  {testResult}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
