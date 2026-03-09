import React, { useEffect, useState } from "react";
import "./Home.css";
// import logo from "../assets/locallegend_logo.png";
import santini from "../assets/logo-santini.png";
import form from "../assets/fill-the-form.png";
import payment from "../assets/payment.png";
import receipt from "../assets/email-receipt.png";
import race from "../assets/race.png";
import support_sponsor_media from "../assets/support-sponsored-media.png";
import VideoEmbed from "../components/VideoEmbed";

const Home = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

  const handleResize = () => {
    setIsMobile(window.innerWidth <= 480);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="home-layout">
      <div className="home-landing-bg">
        {/* <div className="text-description">
          <div>
            <div className="landing-logo">
              <img
                src={logo}
                alt="Local Legend Logo"
                style={{
                  height: isMobile ? "32px" : "84px",
                  padding: "5px",
                  display: "flex",
                }}
              />
              <span
                style={{
                  color: "#d51e25",
                  fontWeight: "bold",
                  fontSize: isMobile ? "32px" : "96px",
                  fontStyle: "italic",
                }}
              >
                2025
              </span>
            </div>
          </div>
          <div
            style={{
              fontWeight: "bold",
              fontSize: isMobile ? "18px" : "36px",
              fontStyle: "italic",
              marginTop: "20px",
              marginBottom: "20px",
            }}
          >
            Cycling between 3 Mountains
          </div>
          <div
            style={{
              fontSize: isMobile ? "16px" : "24px",
              fontStyle: "italic",
            }}
          >
            Journey to be a{" "}
            <span style={{ color: "#d51e25", fontWeight: "bold" }}>LEGEND</span>
          </div>
          <div
            style={{
              fontSize: isMobile ? "16px" : "24px",
              fontStyle: "italic",
            }}
          >
            28 Juni 2025
          </div>
        </div> */}
      </div>
      <div className="home-about-us">
        <div className="section-title">ABOUT LOCAL LEGEND</div>
        <div className="description">
          Local Legend is a cycling event that is being held to seek these
          talented people from different communities within the country. At
          Local Legend, we want to achieve certain goal and challenge our
          personal limitation in this cycling challenge. As a platform, Local
          Legend celebrates environmental action and healthy lifestyle of
          communities and individuals to create a more sustainable world.
        </div>
      </div>
      <div className="official-jersey">
        <div
          className="text-description"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: isMobile ? "20px" : "24px",
              fontWeight: "bold",
              fontStyle: "italic",
              color: "#d51e25",
            }}
          >
            OUR RACE JERSEY
          </div>
          <div
            style={{
              fontSize: isMobile ? "16px" : "18px",
              marginTop: "20px",
              marginBottom: "20px",
            }}
          >
            Official Jersey by:
          </div>
          <img
            src={santini}
            alt="Logo Santini"
            style={{ marginTop: "20px", width: isMobile ? "50%" : "30%" }}
          />
        </div>
      </div>
      <div className="registration-timeline">
        <div className="section-title">How to join Local Legend</div>
        <div className="steps">
          <div className="fill-the-form">
            <img src={form} alt="Fill the Form" />
            <div
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                marginTop: "20px",
              }}
            >
              Fill the form
            </div>
          </div>
          <div className="payment">
            <img src={payment} alt="Payment" />
            <div
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                marginTop: "20px",
              }}
            >
              Do the Payment
            </div>
          </div>
          <div className="email-receipt">
            <img src={receipt} alt="Email Receipt" />
            <div
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                marginTop: "20px",
              }}
            >
              Get the email receipt
            </div>
          </div>
          <div className="race">
            <img src={race} alt="Race" />
            <div
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                marginTop: "20px",
              }}
            >
              Let's Race!
            </div>
          </div>
        </div>
      </div>
      <div className="videos">
        <div className="section-title">Videos</div>
        <div className="video-container">
          <VideoEmbed
            width={isMobile ? "auto" : "560"}
            height={isMobile ? "230" : "315"}
            src="https://www.youtube.com/embed/aZp26chS-fg"
            title="LOCAL LEGEND 2024 MAGELANG"
          />
        </div>
      </div>
      <div
        className="support-sponsor-media-partner"
        style={{
          padding: isMobile ? "20px 20px" : "50px 50px",
        }}
      >
        <img
          src={support_sponsor_media}
          alt="Partners"
          style={{
            width: isMobile ? "100%" : "100%",
            margin: "20px 0px",
            height: isMobile ? "auto" : "auto",
          }}
        />
      </div>
    </div>
  );
};

export default Home;
