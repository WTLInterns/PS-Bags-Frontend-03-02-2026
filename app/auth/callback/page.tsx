'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiLoader, FiCheckCircle, FiXCircle } from 'react-icons/fi';

export default function AuthCallback() {
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Processing authentication...');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const token = urlParams.get('token');
        const error = urlParams.get('error');

        if (error) {
          setStatus('error');
          setMessage(`Authentication failed: ${error}`);
          setTimeout(() => {
            window.close();
          }, 3000);
          return;
        }

        if (!token) {
          setStatus('error');
          setMessage('No token received from authentication');
          setTimeout(() => {
            window.close();
          }, 3000);
          return;
        }

        // Decode JWT token to get user info
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          console.log('JWT Payload:', payload);
          
          const user = {
            id: payload.sub || payload.id,
            email: payload.email || payload.preferred_email,
            firstName: payload.given_name || payload.first_name || payload.firstName || 'User',
            lastName: payload.family_name || payload.last_name || payload.lastName || 'Name',
            picture: payload.picture,
            role: payload.role || 'USER'
          };
          
          console.log('Constructed user object:', user);

          // Store in localStorage
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));

          setStatus('success');
          setMessage('Authentication successful!');

          // Send success message to parent window
          if (window.opener) {
            window.opener.postMessage({
              type: 'GOOGLE_AUTH_SUCCESS',
              token: token,
              user: user
            }, 'http://localhost:3000');
          }

          // Redirect to home page after success
          setTimeout(() => {
            window.location.href = 'http://localhost:3000';
          }, 1500);

        } catch (tokenError) {
          console.error('Token decode error:', tokenError);
          setStatus('error');
          setMessage('Invalid token received');
          setTimeout(() => {
            window.close();
          }, 3000);
        }

      } catch (error) {
        console.error('Callback error:', error);
        setStatus('error');
        setMessage('An error occurred during authentication');
        
        // Send error message to parent window
        if (window.opener) {
          window.opener.postMessage({
            type: 'GOOGLE_AUTH_ERROR',
            message: 'Network error occurred'
          }, 'http://localhost:3000');
        }

        setTimeout(() => {
          window.close();
        }, 3000);
      }
    };

    handleCallback();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4">
        <div className="text-center">
          {status === 'loading' && (
            <>
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <FiLoader className="w-12 h-12 text-amber-600 animate-spin" />
                  <div className="absolute inset-0 w-12 h-12 border-4 border-amber-200 rounded-full"></div>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Authenticating</h2>
              <p className="text-gray-600">{message}</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <FiCheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Success!</h2>
              <p className="text-gray-600">{message}</p>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <FiXCircle className="w-8 h-8 text-red-600" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Authentication Failed</h2>
              <p className="text-gray-600">{message}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
