import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from "./Home";
import RegisterForm from "./RegisterForm";
import Login from "./Login";
import Contact from "./Contact";
function App() {
  return (
    <Router>
      <nav style={{ textAlign: 'center', marginBottom: '20px' }}>
        <Link to="/">Home</Link> |{' '}
        <Link to="/RegisterForm">Registerform</Link> |{' '}
        <Link to="/Login">Login</Link> |{' '}
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/RegisterForm" element={<RegisterForm />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
