import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export const HomePage = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    document.title = "Home | Postcard App";
  }, []);

  return (
    <div className="App">
      <div className="hero">
        <img
          src="/Postcard example 1.png"
          className="postcard"
          alt="Postcard Example"
        />
        <div className="content">
          <h1>
            <span className="title-line">Build a Christmas</span>
            <br />
            <span className="title-line">Postcard</span>
          </h1>
          <div className="home-buttons">
            <button className="home-btn" onClick={() => navigate('/create')} data-testid="create-postcard-btn">Create a postcard</button>
            <button className="home-btn" onClick={() => navigate('/postcards')} data-testid="view-library-btn">View Library</button>
            <button className="home-btn" onClick={() => navigate('/users/1')} data-testid="view-profile-btn">View Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
};
