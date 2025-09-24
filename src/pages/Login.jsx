import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token); // save token
      setMessage("Login Successful!");
    } catch (err) {
      setMessage(err.response.data.message);
    }
  };

  return (
    <div>
      <h2 className="font-bold">Login</h2>
      <form onSubmit={handleLogin}>
        <input className="border"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input className="border"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit gap-5" className="border hover:bg-amber-300">Login</button>
      </form>
      <p>{message}</p>
    </div>
  );
};

export default Login;