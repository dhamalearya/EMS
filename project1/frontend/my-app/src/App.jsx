import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar'; 
import SearchEmployee from './components/SearchEmployee';
import Update from './components/Update';
import DeleteEmployee from './components/DeleteEmployee';
import Allemployee from './components/Allemployee';
import Navbar from './components/navbar';
import AddEmployee from './components/AddEmployee';
import Login from './components/Authentication/Login';
import Register from './components/Authentication/Register';

const MainLayout = ({ children }) => (
  <>
    <Navbar />
    <div className="flex">
      <Sidebar />
      <div className="p-4 flex-grow">{children}</div>
    </div>
  </>
);

const AuthLayout = ({ children }) => (
  <div className="flex items-center justify-center h-screen bg-gray-100">
    {children}
  </div>
);

const App = () => {
  const isAuthenticated = Boolean(localStorage.getItem('authToken')); // Ensure this returns a boolean

  return (
    <Router>
      <Routes>
        {/* Authentication Routes */}
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/all" replace /> : <AuthLayout><Login /></AuthLayout>
          }
        />
        <Route
          path="/register"
          element={
            isAuthenticated ? <Navigate to="/all" replace /> : <AuthLayout><Register /></AuthLayout>
          }
        />

        {/* Main App Routes */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/all" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/add"
          element={
            isAuthenticated ? (
              <MainLayout>
                <AddEmployee />
              </MainLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/search"
          element={
            isAuthenticated ? (
              <MainLayout>
                <SearchEmployee />
              </MainLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/update"
          element={
            isAuthenticated ? (
              <MainLayout>
                <Update />
              </MainLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/delete"
          element={
            isAuthenticated ? (
              <MainLayout>
                <DeleteEmployee />
              </MainLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/all"
          element={
            isAuthenticated ? (
              <MainLayout>
                <Allemployee />
              </MainLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
