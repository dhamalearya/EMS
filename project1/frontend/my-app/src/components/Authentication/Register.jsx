import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { fullname, email, username, password } = formData;

    if (fullname && email && username && password) {
      try {
        const response = await axios.post('http://localhost:3000/register', { fullname, email, username, password });
        setSuccess('Registration successful!');
        setError('');
        setFormData({ fullname: '', email: '', username: '', password: '' }); 
        setTimeout(() => navigate('/login'), 2000); 
      } catch (err) {
        setError(err.response?.data?.message || 'Registration failed');
        setSuccess('');
      }
    } else {
      setError('Please fill all fields.');
      setSuccess('');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-gray-500 text-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fullname" className="block mb-2 text-sm">Full Name</label>
            <input
              type="text"
              id="fullname"
              className="w-full px-3 py-2 text-gray-900 bg-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-customPink"
              value={formData.fullname}
              onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2 text-sm">Email</label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 text-gray-900 bg-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-customPink"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="username" className="block mb-2 text-sm">Username</label>
            <input
              type="text"
              id="username"
              className="w-full px-3 py-2 text-gray-900 bg-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-customPink"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="password" className="block mb-2 text-sm">Password</label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 text-gray-900 bg-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-customPink"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          {success && <p className="text-green-400 text-sm">{success}</p>}
          <button
            type="submit"
            className="w-full bg-customPink text-white py-2 rounded hover:bg-pink-600 transition-colors duration-200"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-500">
          Already have an account? <Link to="/login" className="text-customPink">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
