import { useState } from "react";
import axios from "axios";

function Form() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    college: "",
    department: "",
    year: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/members", formData);

      // clear form after submit
      setFormData({
        fullName: "",
        email: "",
        college: "",
        department: "",
        year: "",
      });

      alert("Member added successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Error adding member ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        className="border p-2 rounded w-full"
        required
      />

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="border p-2 rounded w-full"
        required
      />

      {/* College */}
      <input
        type="text"
        name="college"
        placeholder="College"
        value={formData.college}
        onChange={handleChange}
        className="border p-2 rounded w-full"
      />

      {/* Department */}
      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        className="border p-2 rounded w-full"
      />

      {/* Year */}
      <input
        type="number"
        name="year"
        placeholder="Year"
        value={formData.year}
        onChange={handleChange}
        className="border p-2 rounded w-full"
      />

      {/* Button */}
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600"
      >
        Add Member
      </button>
    </form>
  );
}

export default Form;