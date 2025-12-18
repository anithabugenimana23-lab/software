import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from "./Home";
import RegisterForm from "./RegisterForm";
import Login from "./Login";
import Contact from "./Contact";
import"./App.css";
function App() {
  return (
    <Router>
      <nav style={{ textAlign: 'center', marginBottom: '20px' }}>
        <Link to="/">Home</Link> |{' '}
        <Link to="/register">Registerform</Link> |{' '}
        <Link to="/login">Login</Link> |{' '}
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
