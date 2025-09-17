import React, { useState } from "react";


const Registration = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
 
  });


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    var res = fetch("http://localhost:4000/register",{
    method:"POST",
    headers: {
        "Content-Type": "application/json",
      },
    body: JSON.stringify(formData),
    })
   var data = await res.json();
if(data.msg=="Success"){
alert("SignUp Successful")
}
else{
alert("Not Correct")
}
  };

  return (
    <div className="d-flex align-items-center justify-content-center mt-5">
      <div className="card shadow-lg p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-4">Sign Up</h3>


        <form onSubmit={handleSubmit}>
 
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your username"
            />
          </div>

     
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your password"
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-100">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <a href="/login" className="text-decoration-none">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Registration;
