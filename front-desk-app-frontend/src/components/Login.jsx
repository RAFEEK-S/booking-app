import React, { useState } from "react";
import "../App.css";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");
    const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    try{
      const response = await api.post("/auth/login",{
        email,
        password,
      })
      localStorage.setItem("token",response.data.token)
      navigate("/booking")
    }catch(error){
      setError("Invalid email or password")
    }
  };
  return (
    <div className="section-login">
        
      <form onSubmit={handleLogin}>
        <h1>LOGIN:</h1>
        <input
          type="email"
          className="input-email"
          value={email}
          placeholder="EX:rafeek@gmail.com"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="input-password"
          value={password}
          placeholder="Password"
           onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
