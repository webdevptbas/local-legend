import React, { useEffect, useState } from "react";
import "./MainEvent.css";
import { useNavigate } from "react-router-dom";
import shortRoute from "../../assets/short-route.png";
import longRoute from "../../assets/long-route.png";
import RacePack from "../../components/RacePack";
import packs from "./packItem";
import TableComponent from "../../components/TableComponent";
import { manTable, womanTable } from "./tableItem";

const MainEvent = () => {
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 480px)");

    // Set initial value based on media query
    setIsMobile(mediaQuery.matches);

    // Handler to update `isMobile` based on media query
    const handleMediaChange = (e) => setIsMobile(e.matches);

    // Attach the listener for media query changes
    mediaQuery.addEventListener("change", handleMediaChange);

    // Clean up the event listener
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  return (
    <div className="main-event-layout">
      <div className="main-event-landing-bg">
        <div className="btn-register" onClick={() => navigate("/register")}>
          Register Now
        </div>
      </div>
      <div className="race-category">
        <div className="content-container">
          <div className="long-category">
            <div className="section-title" style={{ color: "#0050b1" }}>
              Long Category
            </div>
            <div className="start-finish">Start & Finish</div>
            <div className="place">Balkondes Wanurejo Desa Tanjungsari</div>
            <div className="distance-elevation">
              <div className="distance">
                <div className="value">120KM</div>
                <div>Distance</div>
              </div>
              <div className="elevation">
                <div className="value">2400M</div>
                <div>Elevation</div>
              </div>
            </div>
          </div>
          <div className="map-route">
            <img src={longRoute} alt="Long route" />
          </div>
        </div>
        <hr />
        <div className="content-container">
          <div className="short-category">
            <div className="section-title" style={{ color: "#0050b1" }}>
              Short Category
            </div>
            <div className="start-finish">Start & Finish</div>
            <div className="place">Balkondes Wanurejo Desa Tanjungsari</div>
            <div className="distance-elevation">
              <div className="distance">
                <div className="value">98KM</div>
                <div>Distance</div>
              </div>
              <div className="elevation">
                <div className="value">1600M</div>
                <div>Elevation</div>
              </div>
            </div>
          </div>
          <div className="map-route">
            <img src={shortRoute} alt="Short Route" />
          </div>
        </div>
      </div>
      <div className="race-price">
        <div className="short-container" onClick={() => navigate("/register")}>
          <div className="short-route">
            <div className="jersey-text">
              <div className="section-title">REGISTER</div>
              <div className="section-title">SHORT ROUTE</div>
            </div>
          </div>
        </div>
        <div className="long-container" onClick={() => navigate("/register")}>
          <div className="long-route">
            <div className="jersey-text">
              <div className="section-title">REGISTER</div>
              <div className="section-title">LONG ROUTE</div>
            </div>
          </div>
        </div>
      </div>
      <div className="race-pack">
        <div className="section-title">RACE PACK</div>
        <div className="pack-container">
          {packs.map((pack, index) => (
            <RacePack img={pack.img} title={pack.title} />
          ))}
        </div>
      </div>
      <div className="age-category">
        <div className="section-title">Age Category</div>
        <div className="table-container">
          <TableComponent title={"Man Hobbies"} tableData={manTable} />
          <TableComponent title={"Woman Hobbies"} tableData={womanTable} />
        </div>
      </div>
    </div>
  );
};

export default MainEvent;
