import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from "./pages/Login";
import Register from "./pages/Register";
import Post from "./pages/Post"; // Changed from Posts to Post
import CreatePost from "./pages/CreatePost"; 


export default function App() {
  // Safe token initialization
  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem('token');
    return (!savedToken || savedToken === "undefined") ? null : savedToken;
  });

  // Safe user initialization to prevent JSON.parse crashes
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser || savedUser === "undefined") return null;
    try {
      return JSON.parse(savedUser);
    } catch (e) {
      return null;
    }
  });

  const handleAuthSuccess = (newToken, userData) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(newToken);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };
  return (
    <div className="app-container">
      <Routes>
        {/* Main Feed / Posts Page */}
        <Route 
          path="/" 
          element={
            token ? (
              <Post user={user} token={token} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />

        {/* Create Post Page */}
        <Route 
          path="/create-post" 
          element={
            token ? (
              <CreatePost token={token} />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />

        {/* Login Page */}
        <Route 
          path="/login" 
          element={
            !token ? (
              <Login onAuthSuccess={handleAuthSuccess} switchToRegister={() => window.location.href = '/register'} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />

        {/* Register Page */}
        <Route 
          path="/register" 
          element={
            !token ? (
              <Register onAuthSuccess={handleAuthSuccess} switchToLogin={() => window.location.href = '/login'} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
