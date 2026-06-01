import React, { useState } from 'react';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email && password) {
      alert(`Welcome back! ${email}`);
    } else {
      alert('Please fill in all fields!');
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>🔒 Login to SCL Network</h2>
        <p>Enter your credentials to access your account</p>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-submit" onClick={handleLogin}>
          Login
        </button>

        <p className="forgot">Forgot your password? <button style={{background:'none', border:'none', color:'#1a73e8', cursor:'pointer'}}>Reset here</button></p>
      </div>
    </div>
  );
}

export default Login;