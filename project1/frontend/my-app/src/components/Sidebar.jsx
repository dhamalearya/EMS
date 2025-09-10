import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Ensure you are using react-router-dom for navigation

const Sidebar = () => {
  const [open, setOpen] = useState(true);

  const Menus = [
    { title: 'Add Employee', path: '/add' },
    { title: 'Search Employee', path: '/search' },
    { title: 'Update Employee', path: '/update' },
    { title: 'Delete Employee', path: '/delete' },
    { title: 'View All Employees', path: '/all' },
  ];

  return (
    <div className="flex">
      <div
        className={`${
          open ? 'w-72' : 'w-20'
        } bg-gray-500 shadow-lg min-h-screen p-5 pt-8  duration-300 relative `}
      >
        <div className="flex items-center justify-center mb-6">
          <h1
            className={`text-white font-medium text-xl ${
              !open && 'hidden'
            }`}
          >
            ADMIN ACTION
          </h1>
        </div>

        {/* Menu List */}
        <ul className="pt-6">
          {Menus.map((menu, index) => (
            <li
              key={index}
              className={`rounded-md p-2 cursor-pointer hover:bg-customPink text-gray-100 text-lg mb-5`}
            >
              <Link to={menu.path} className="block">
                {menu.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
