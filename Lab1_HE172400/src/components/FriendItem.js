import React from "react";

const FriendItem = ({ id, name, age, address, isFollowing, onToggleFollow }) => {
  return (
    <li className="friend-item">
      <div className="friend-details">
        <span className="friend-name">{name}</span>
        <span className="friend-sub">
          {age} years old • {address}
        </span>
      </div>
      <button
        type="button"
        onClick={() => onToggleFollow(id)}
        className={`follow-badge ${
          isFollowing ? "following" : "not-following"
        }`}
      >
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </li>
  );
};

export default FriendItem;
