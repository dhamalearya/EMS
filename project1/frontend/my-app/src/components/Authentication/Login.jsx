import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post('/login', { email, password });
      localStorage.setItem('authToken', data.token);
      window.location.href = '/all'; 
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white text-gray-800 p-8 rounded-lg shadow-md w-96">
        <h1 className="text-xl font-bold text-customPink mb-6">Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-customPink"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-customPink"
            />
          </div>
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          <button
            type="submit"
            className="w-full bg-customPink text-white py-2 rounded-lg transition duration-200 hover:bg-pink-600 focus:outline-none"
          >
            Login
          </button>
        </form>
        <p className="text-center text-sm mt-4">
          <span className="text-gray-600">New here? </span>
          <Link
            to="/register"
            className="text-customPink font-semibold hover:text-pink-600 transition duration-200"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
