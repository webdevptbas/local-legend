import React from "react";
import "../pages/Journal.css";

const NewsComponent = ({ src, title, link, source }) => {
  return (
    <div className="news-card">
      <a href={link} target="_blank" rel="noopener noreferrer">
        <img src={src} alt={title} />
        <div className="news-card-content">
          <div className="news-source">{source}</div>
          <div className="news-title">{title}</div>
        </div>
      </a>
    </div>
  );
};

export default NewsComponent;
