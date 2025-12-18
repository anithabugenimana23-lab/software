 Home.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('User Name:', name);

    
    navigate('/login');
  };

  return (
    <div>
      <h1>Welcome to Home page</h1>
      </div>
      
  );
}

export default Home;