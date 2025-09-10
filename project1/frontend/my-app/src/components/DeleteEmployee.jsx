import React, { useState } from "react";
import axios from "axios";

const EmployeeDelete = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeDetails, setEmployeeDetails] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSearch = async () => {
    if (!employeeId) {
      setError("Please enter a valid Employee ID.");
      setEmployeeDetails(null);
      return;
    }

    try {
      setError("");
      setSuccess("");
      const response = await axios.get(
        `http://localhost:3000/getEmployee/${employeeId}`
      );

      if (response.data) {
        setEmployeeDetails(response.data);
      } else {
        setEmployeeDetails(null);
        setError("Employee not found.");
      }
    } catch (err) {
      setEmployeeDetails(null);
      setError("Error fetching employee details. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (!employeeId) {
      setError("Please enter a valid Employee ID.");
      return;
    }

    try {
      setError("");
      setSuccess("");
      await axios.delete(`http://localhost:3000/deleteEmployee/${employeeId}`);
      setSuccess("Employee deleted successfully.");
      setEmployeeDetails(null);
      setEmployeeId(""); 
    } catch (err) {
      setError("Error deleting employee. Please try again.");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4 text-center">Delete Employee</h1>
      <div className="flex items-center space-x-4">
        <input
          type="text"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          placeholder="Enter Employee ID"
          className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-customPink"
        />
        <button
          onClick={handleSearch}
          className="bg-customPink text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-500 mt-4">{error}</p>}
      {success && <p className="text-green-500 mt-4">{success}</p>}

      {employeeDetails && (
        <div className="mt-6 p-4 border border-gray-900 rounded-lg shadow-md">
          <h2 className="text-xl font-bold">Employee Details:</h2>
          <p>
            <strong>ID:</strong> {employeeDetails.id}
          </p>
          <p>
            <strong>Name:</strong> {employeeDetails.name}
          </p>
          <p>
            <strong>Email:</strong> {employeeDetails.email}
          </p>
          <p>
            <strong>Address:</strong> {employeeDetails.address}
          </p>
          <p>
            <strong>Contact Number:</strong> {employeeDetails.contactNumber}
          </p>
          <p>
            <strong>Position:</strong> {employeeDetails.position}
          </p>
          <p>
            <strong>Department:</strong> {employeeDetails.department}
          </p>
          <p>
            <strong>Salary:</strong> {employeeDetails.salary}
          </p>

          <button
            onClick={handleDelete}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition"
          >
            Confirm Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeeDelete;
