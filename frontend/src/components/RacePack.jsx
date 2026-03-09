import React from "react";
import "../pages/event/MainEvent.css";

const RacePack = ({ img, title }) => {
  return (
    <div className="race-pack-card">
      <img src={img} alt={title} />
      <div className="title-race-pack">{title}</div>
    </div>
  );
};

export default RacePack;
