import React, { useState } from "react";
import studentProfile from "../data/studentProfile";
import friends from "../data/friends";
import FriendList from "./FriendList";

const StudentProfile = () => {
  const {
    avatar,
    fullName,
    studentId,
    className,
    subject,
    hobbies,
    isOnline: initialOnline,
  } = studentProfile;

  const [isOnline, setIsOnline] = useState(initialOnline);
  const [friendsList, setFriendsList] = useState(friends);

  const toggleStatus = () => {
    setIsOnline((prev) => !prev);
  };

  const handleToggleFollow = (friendId) => {
    setFriendsList((prev) =>
      prev.map((friend) =>
        friend.id === friendId
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend
      )
    );
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-wrapper">
            <img src={avatar} alt={fullName} className="profile-avatar" />
          </div>

          <div className="profile-info">
            <div className="name-row">
              <h2 className="profile-name">{fullName.trim()}</h2>
              <span className={`status-badge ${isOnline ? "online" : "offline"}`}>
                {isOnline ? "Online" : "Offline"}
              </span>
              
            </div>
            <p className="profile-meta">ID: {studentId}</p>
          </div>
        </div>


        <div className="profile-section">
          <h3 className="section-title">Class</h3>
          <ul className="hobby-list">
            <li className="hobby-tag">{className}</li>
          </ul>
        </div>

        <div className="profile-section">
          <h3 className="section-title">Subject</h3>
          <ul className="hobby-list">
            <li className="hobby-tag">{subject}</li>
          </ul>
        </div>

        <div className="profile-section">
          <h3 className="section-title">Hobbies</h3>
          <ul className="hobby-list">
            {hobbies.map((hobby, index) => (
              <li key={index} className="hobby-tag">
                {hobby}
              </li>
            ))}
          </ul>
        </div>
        <button
                type="button"
                className="status-toggle-btn"
                onClick={toggleStatus}
              >
                {isOnline ? "Switch to Offline" : "Switch to Online"}
              </button>

        <FriendList
          friends={friendsList}
          onToggleFollow={handleToggleFollow}
        />
      </div>
    </div>
  );
};

export default StudentProfile;
