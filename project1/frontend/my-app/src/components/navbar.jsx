import React from 'react';
import { useNavigate } from 'react-router-dom'; 

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');

    navigate('/login');
    window.location.reload(); 
  };

  return (
    <nav className="bg-customPink text-white p-4 shadow-hightext-xxl font-bold relativeleft-0 top-0 w-full">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center">
        <div className="text-white font-bold text-2xl">
          <h1>Employee Management</h1>
        </div>

        <div className="flex items-center space-x-6 ml-auto">
          <button
            onClick={handleLogout}
            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-lg transition duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
