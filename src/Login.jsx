
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log('User logged in');
    navigate('/contact'); 
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}>
        <label>Email:</label><br />
        <input type="email" required /><br /><br />
        <label>Password:</label><br />
        <input type="password" required /><br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;