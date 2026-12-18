

import React from "react";
import './Login.css'

const LoginSignup = () => {
  return (
    <div className="login-container">
      <div className="login-box">

        <h2 className="login-title">Welcome Back 👋</h2>
        <p className="login-subtitle">
          Login to continue shopping
        </p>

        <form className="login-form">
          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="login-text">
          Don’t have an account? <span>Create one</span>
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;
