


import React from 'react';
import { Link, useNavigate } from 'react-router-dom';


const NavBar=({onLogout})=> {
  const navigate=useNavigate();
  const handleclick=async()=>{
    const token = localStorage.getItem('token');
    try{
      
    await fetch("https://my-social-app-backend-p30s.onrender.com/api/auth/logout", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
    localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (onLogout) onLogout();
      navigate('/login');

    }catch(error){
      console.error('Error logging out', error)
    }
  


  }
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <h2>My Social App</h2>
      </div>
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/create-post" className="create-btn">Create Post</Link>
        <Link to="/logout" onClick={handleclick} className="logout-btn">Logout</Link>
        
      </nav>
    </header>
  );
}

export default NavBar;
