
import React, { useState } from 'react';

interface PasswordScreenProps {
  onSuccess: () => void;
}

const CORRECT_PASSWORD = 'hafizah2026'; // Hardcoded password

export const PasswordScreen: React.FC<PasswordScreenProps> = ({ onSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setError(null);
      onSuccess();
    } else {
      setError('Incorrect password. Please try again.');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 font-sans">
      <div className="w-full max-w-md">
         <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="p-2 bg-blue-100 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800">CLO Verifier</h1>
                <p className="text-sm md:text-md text-slate-500">Your Digital Auditor for MQF Compliance</p>
            </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-slate-200 border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-700 text-center mb-4">Enter Password to Continue</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="password-input" className="sr-only">
                Password
              </label>
              <input
                id="password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border-2 border-slate-200 rounded-xl shadow-sm focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 sm:text-sm transition-all duration-300"
                placeholder="Password"
                autoFocus
                aria-describedby={error ? "password-error" : undefined}
              />
            </div>
            {error && <p id="password-error" className="text-red-600 text-sm text-center -mt-2">{error}</p>}
            <div>
              <button
                type="submit"
                className="w-full px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 disabled:bg-slate-400 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
              >
                Unlock
              </button>
            </div>
          </form>
        </div>
      </div>
       <footer className="text-center mt-8 text-sm text-slate-500">
         <p>&copy; 2026 Hafizah Bahaludin. All Rights Reserved.</p>
       </footer>
    </div>
  );
};
