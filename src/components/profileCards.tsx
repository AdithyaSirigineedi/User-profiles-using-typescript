import React, { useState } from 'react';
import Users from '../data/data.js';
import ResponsiveAppBar from './navbar.tsx';
import '../App.css';

const ProfileCards = () => {
  const [usersData] = useState(Users);

  const getLastSeenText = (hours: number) => {
    if (hours < 1) {
      return "Last seen just now";
    } else if (hours < 24) {
      return `Last seen ${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else if (hours < 168) {
      const days = Math.floor(hours / 24);
      return `Last seen ${days} day${days > 1 ? 's' : ''} ago`;
    } else {
      return "Last seen several days ago";
    }
  };

  return (
    <>
      <ResponsiveAppBar />
      <div className="cards-container">
        {usersData.map((user, index) => (
          <div className="card" key={index}>
            <div className="card-header">
              <img src={user.img} alt={user.name} />
              <div className="card-title">{user.title}</div>
              <div className="card-price">{user.price}</div>
            </div>

            <div className="card-body" style={{ backgroundColor: "#f4f4f4" }}>
              <div className="card-username">{user.name}</div>

              <div className="card-location">
                <i className="fas fa-map-marker-alt"></i>{" "}
                <span>{user.location}</span>
              </div>

              <div className="card-description">{user.description}</div>

              <div className="btns">
                <button className="btn-outline">VIEW CV</button>
                <button
                  className="btn-filled"
                  style={{ backgroundColor: "#3398db" }}
                >
                  MAKE OFFER
                </button>
              </div>

              <div className="card-status">
                {user.status === "online"
                  ? "Online"
                  : getLastSeenText(user.hours)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProfileCards;