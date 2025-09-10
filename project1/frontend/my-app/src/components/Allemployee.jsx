import React, { useEffect, useState } from "react";
import axios from "axios";

const AllEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setError(""); 
        const response = await axios.get("http://localhost:3000/getAllEmployees");

        if (Array.isArray(response.data)) {
          setEmployees(response.data);
        } else {
          throw new Error("Invalid API response format.");
        }
      } catch (err) {
        console.error("Error fetching employees:", err);
        setError("Failed to fetch employee data. Please try again later.");
      }
    };

    fetchEmployees();
  }, []);

  const formatValue = (value) => {
    if (value === null || value === undefined) return "N/A"; 
    if (typeof value === "object") return JSON.stringify(value); 
    return String(value); 
  };

  return (
    <div className="max-w-9xl mx-auto mt-8 p-4">
      <h1 className="text-xl font-bold mb-4 text-left">All Employees</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {employees.length > 0 ? (
        <table className="table-auto align-top border-collapse border border-gray-500">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="border border-gray-400 px-4 py-2">ID</th>
              <th className="border border-gray-400 px-4 py-2">Name</th>
              <th className="border border-gray-400 px-4 py-2">Age</th>
              <th className="border border-gray-400 px-4 py-2">Gender</th>
              <th className="border border-gray-400 px-4 py-2">Email</th>
              <th className="border border-gray-400 px-4 py-2">Contact Number</th>
              <th className="border border-gray-400 px-4 py-2">Address</th>
              <th className="border border-gray-400 px-4 py-2">Date of Birth</th>
              <th className="border border-gray-400 px-4 py-2">Employee Type</th>
              <th className="border border-gray-400 px-4 py-2">Skills</th>
              <th className="border border-gray-400 px-4 py-2">Position</th>
              <th className="border border-gray-400 px-4 py-2">Salary</th>
            </tr>
            {/* id: req.body.id,
      name: req.body.name,
      age: req.body.age,
      gender: req.body.gender,
      email: req.body.email,
      contactNumber: req.body.contactNumber,
      address: req.body.address,
      dob: req.body.dob,
      employeeType: req.body.employeeType,
      skills: req.body.skills,
      position: req.body.position,
      salary: req.body.salary,
       */}
          </thead>
          <tbody>
            {employees.map((employee, index) => (
              <tr key={index} className="text-center hover:bg-gray-200">
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.id)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.name)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.age)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.gender)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.email)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.contactNumber)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.address)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.dob)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.employeeType)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.skills)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.position)}</td>
                <td className="border border-gray-400 px-4 py-2">{formatValue(employee.salary)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !error && <p>No employees found.</p>
      )}
    </div>
  );
};

export default AllEmployees;
