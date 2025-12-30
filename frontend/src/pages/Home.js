import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Home = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="home-container">
      <h1>Welcome to Optimistic Feline</h1>
      <p>A full-stack application with Django REST Framework and React</p>
      <div className="home-actions">
        {isAuthenticated ? (
          <Link to="/dashboard" className="button">
            Go to Dashboard
          </Link>
        ) : (
          <>
            <Link to="/login" className="button">
              Login
            </Link>
            <Link to="/register" className="button button-secondary">
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
