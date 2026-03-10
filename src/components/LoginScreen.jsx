import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const LoginScreen = ({ setUser, registeredUser }) => {
  const navigate = useNavigate();
  const [input, setInput] = useState(''); // username or email
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (!input || !password) {
      alert('Please enter your credentials');
      return;
    }

    // Check credentials
    if (
      registeredUser &&
      (input === registeredUser.username || input === registeredUser.email) &&
      password === registeredUser.password
    ) {
      setUser({ name: registeredUser.username, email: registeredUser.email });
      setError('');
      navigate('/dashboard');
    } else {
      setError('Invalid username/email or password');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">Login</h2>
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Username or Email"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-secondary">Login</button>
        </form>

        <div className="auth-footer">
          <span>Don't have an account? </span>
          <button className="link-btn" onClick={() => navigate('/register')}>Register</button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
