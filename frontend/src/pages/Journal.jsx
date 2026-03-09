import React from "react";
import "./Journal.css";
import NewsComponent from "../components/NewsComponent";
import news from "./newsItem";

const Journal = () => {
  return (
    <div className="journal-layout">
      <div className="journal-title">
        <div
          className="section-title"
          style={{
            marginBottom: "20px",
          }}
        >
          LOCAL LEGEND JOURNAL
        </div>
        <div className="journal-description">
          Welcome to the Local Legend Journal.
        </div>
        <div className="journal-description">
          It's a repository of stories, images - activities about Local Legend
        </div>
      </div>
      <div className="journal-news">
        <div className="section-title">News</div>
        <div className="news-container">
          {news.map((newsItem, index) => (
            <NewsComponent
              src={newsItem.src}
              link={newsItem.link}
              title={newsItem.title}
              source={newsItem.source}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Journal;
