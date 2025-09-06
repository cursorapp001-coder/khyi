import React, { useState } from 'react';

interface AdminLoginPageProps {
  onLogin: () => void;
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'khyi' && password === 'khyi2025') {
      setError('');
      onLogin();
    } else {
      setError('Username atau password salah.');
    }
  };

  return (
    <div className="bg-background-body min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-6">
           <img 
              src="https://i.ibb.co/s9FsQMwX/Whats-App-Image-2025-09-06-at-11-42-56-removebg-preview.png" 
              alt="KHYI Law Firm Logo" 
              className="h-16"
            />
            <span className="ml-3 self-center text-3xl font-sans font-bold text-red-500">KHYI</span>
        </div>
        
        <div className="bg-background-card border border-border-color rounded-3xl p-8 shadow-2xl shadow-black/20">
          <h1 className="text-2xl font-sans font-bold text-white text-center">Admin Login</h1>
          <p className="text-center text-gray-400 mt-2 text-sm">Masuk untuk mengelola konten website.</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm font-semibold text-gray-400 mb-2">Username</label>
              <input 
                type="text" 
                id="username" 
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="khyi"
                required 
                className="w-full px-4 py-3 bg-background-body border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white" 
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-400 mb-2">Password</label>
              <input 
                type="password" 
                id="password" 
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required 
                className="w-full px-4 py-3 bg-background-body border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white" 
              />
            </div>

            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}
            
            <div className="pt-2">
                <button 
                  type="submit" 
                  className="w-full px-6 py-3 rounded-2xl font-semibold bg-primary text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-card transition-opacity shadow-lg shadow-primary/20"
                >
                  Login
                </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;