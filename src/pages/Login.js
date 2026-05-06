import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    console.log("SENDING:", user, pass); // 🔥 debug

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: user,
          password: pass,
        }),
      });

      const data = await res.json();
      console.log("RESPONSE:", data); // 🔥 debug

      if (data.success) {
        alert(data.msg || "Login Success");
        navigate("/home");
      } else {
        alert(data.msg || "Invalid username or password");
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      alert("Could not connect to the backend server. Make sure your server is running on port 5000.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={user}  // ✅ IMPORTANT
        onChange={(e) => setUser(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={pass}  // ✅ IMPORTANT
        onChange={(e) => setPass(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}