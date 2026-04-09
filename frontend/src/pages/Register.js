import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    country: "",
    city: "",
    university: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/auth/register",
      formData
    );

    alert(res.data.message);
  };

  return (
    <div>
      <h2>Student Register</h2>

      <input name="fullName" placeholder="Full Name" onChange={handleChange} />
      <br />

      <input name="email" placeholder="Email" onChange={handleChange} />
      <br />

      <input name="password" placeholder="Password" onChange={handleChange} />
      <br />

      <input name="country" placeholder="Country" onChange={handleChange} />
      <br />

      <input name="city" placeholder="City" onChange={handleChange} />
      <br />

      <input name="university" placeholder="University" onChange={handleChange} />
      <br />

      <button onClick={handleSubmit}>Register</button>
    </div>
  );
}

export default Register;