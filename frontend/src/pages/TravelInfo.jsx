import React from "react";
import "./TravelInfo.css";

const TravelInfo = () => {
  return (
    <div className="travel-info-layout">
      <div className="event-location">
        <div className="event-text-container">
          <div className="section-title">EVENT LOCATION</div>
          <div className="travel-location">
            Balkondes Wanurejo Desa Tanjungsari
          </div>
          <div className="travel-info-description">
            Dusun 9, Wanurejo, Kec. Borobudur, Kabupaten Magelang, Jawa Tengah
            56553
          </div>
        </div>
        <div className="image-padding">
          <iframe
            className="map-style"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31636.82625959123!2d110.18793760202401!3d-7.618072476159843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a8c9924a72d3f%3A0xc72cb9f431f8b1a!2sBalkondes%20Wanurejo!5e0!3m2!1sen!2sid!4v1729760661103!5m2!1sen!2sid"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      <div className="travel-hotel-location">
        <div className="travel-text-container">
          <div className="section-title" style={{ color: "#0050b1" }}>
            TRAVEL & HOTEL INFORMATION
          </div>
          <div className="travel-info">
            Yogyakarta International Airport, Kulon Progo{" "}
            <span style={{ fontStyle: "italic" }}>(YIA)</span>
          </div>
          <div className="travel-info">
            Semarang General Ahmad Yani International Airport{" "}
            <span style={{ fontStyle: "italic" }}>(SRG)</span>
          </div>
          <div className="travel-info">
            Kereta Stasiun Yogyakarta{" "}
            <span style={{ fontStyle: "italic" }}>(YK)</span>
          </div>
        </div>
        <div className="hotel-text-container">Hotel to be announced</div>
      </div>
    </div>
  );
};

export default TravelInfo;
