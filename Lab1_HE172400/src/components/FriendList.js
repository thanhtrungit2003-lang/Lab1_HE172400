import React from "react";
import FriendItem from "./FriendItem";

const FriendList = ({ friends, onToggleFollow }) => {
  return (
    <div className="profile-section">
      <h3 className="section-title">Friends ({friends.length})</h3>
      <ul className="friend-list">
        {friends.map(({ id, name, age, address, isFollowing }) => (
          <FriendItem
            key={id}
            id={id}
            name={name}
            age={age}
            address={address}
            isFollowing={isFollowing}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </ul>
    </div>
  );
};

export default FriendList;
