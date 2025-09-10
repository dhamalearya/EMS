import React, { useState , useRef } from "react";
import axios from "axios";

const Forms = () => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    age: "",
    gender: "Male",
    email: "",
    contactNumber: "",
    address: "",
    dob: "",
    employeeType: "Fulltime",
    skills: "",
    position: "",
    salary: "",
  });
  

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const validateForm = () => {
    if (!formData.id || !formData.name || !formData.age || !formData.email || !formData.position || !formData.salary) {
      return "Please fill in all required fields.";
    }
    if (isNaN(formData.age) || formData.age <= 0) {
      return "Age must be a positive number.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return "Please enter a valid email address.";
    }
    if (isNaN(formData.salary) || formData.salary <= 0) {
      return "Salary must be a positive number.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    

    try {
      const response = await axios.post("http://localhost:3000/addEmployee", formData);
      setMessage("Employee added successfully!");
      setFormData({
        id: "",
        name: "",
        age: "",
        gender: "Male",
        email: "",
        contactNumber: "",
        address: "",
        dob: "",
        employeeType: "fulltime",
        skills: "",
        position: "",
        salary: "",
      });
      formRef.current.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add employee. Please try again.");
    }
  };

  return (
    <div className="container">
      <h1 className="text-2xl font-bold mb-4 flex justify-center">Employee Registration</h1>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        {message && <p className="text-green-500">{message}</p>}

        <div className="mb-4">
          <label htmlFor="id" className="block text-gray-700 font-bold mb-2">
            ID
          </label>
          <input
            type="text"
            name="id"
            value={formData.id}
            onChange={handleChange}
            placeholder="Enter employee ID"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 font-bold mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
          />
        </div>

        <div class="mb-4">
      <label htmlFor="age" class="block text-gray-700 font-bold mb-2">Age</label>
      <input
        type="number"
        name="age"
        value={formData.age}
        onChange={handleChange}
        placeholder="Enter age"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      />
    </div>

        
        <div className="mb-4">
          <label htmlFor="gender" className="block text-gray-700 font-bold mb-2">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div class="mb-4">
      <label htmlFor="email" class="block text-gray-700 font-bold mb-2">Email</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter email address"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      />
    </div>

    <div class="mb-4">
      <label htmlFor="contactNumber" class="block text-gray-700 font-bold mb-2">Contact Number</label>
      <input
        type="text"
        name="contactNumber"
        value={formData.contactNumber}
        onChange={handleChange}
        placeholder="Enter contact number"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      />
    </div>

    <div class="mb-4">
      <label htmlFor="address" class="block text-gray-700 font-bold mb-2">Address</label>
      <textarea
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Enter address"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      ></textarea>
    </div>

    <div class="mb-4">
      <label htmlFor="dob" class="block text-gray-700 font-bold mb-2">Date of Birth</label>
      <input
        type="date"
        name="dob"
        value={formData.dob}
        onChange={handleChange}
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      />
    </div>

    <div class="mb-4">
      <label htmlFor="employeeType" class="block text-gray-700 font-bold mb-2">Employee Type</label>
      <select
        name="employeeType"
        value={formData.employeeType} 
        onChange={handleChange}
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      >
        <option value="full-time">Full-Time</option>
        <option value="part-time">Part-Time</option>
        <option value="contract">Contract</option>
        <option value="intern">Intern</option>
      </select>
    </div>

    <div class="mb-4">
      <label htmlFor="skills" class="block text-gray-700 font-bold mb-2">Skills</label>
      <input
        type="text"
        name="skills"
        value={formData.skills}
        onChange={handleChange}
        placeholder="Enter skills (comma-separated)"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      />
    </div>

    <div class="mb-4">
      <label htmlFor="position" class="block text-gray-700 font-bold mb-2">Position</label>
      <input
        type="text"
        name="position"
        value={formData.position}
        onChange={handleChange}
        placeholder="Enter position"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      />
    </div>

    <div class="mb-4">
      <label htmlFor="salary" class="block text-gray-700 font-bold mb-2">Salary</label>
      <input
        type="number"
        name="salary"
        value={formData.salary}
        onChange={handleChange}
        placeholder="Enter salary"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2  focus:ring-customPink"
      />
    </div>
        <button
          type="submit"
          className="w-full bg-customPink text-white font-bold py-2 px-4 rounded-lg hover:bg-pink-500 transition-200"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Forms;
