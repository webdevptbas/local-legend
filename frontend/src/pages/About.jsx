import React from "react";
import "./About.css";
import "./aboutItems.jsx";
import galleryItems from "./aboutItems.jsx";

const About = () => {
  return (
    <div className="about-us-layout">
      <div className="about-us-landing-bg"></div>
      <div className="about-us">
        <div className="section-title">ABOUT LOCAL LEGEND</div>
        <div className="about-description">
          Local Legend is a cycling event that is being held to seek these
          talented people from different communities within the country. At
          Local Legend, we want to achieve certain goal and challenge our
          personal limitation in this cycling challenge. As a platform, Local
          Legend celebrates environmental action and healthy lifestyle of
          communities and individuals to create a more sustainable world.
        </div>
      </div>
      <div className="our-history">
        <div className="image-padding">
          <div className="image-break"></div>
        </div>
        <div className="text-container">
          <div className="section-title">OUR HISTORY</div>
          <div className="history-description">
            Local Legend was held for the ﬁrst time on November 2021 as a time
            trial competition. During this pandemic period, local cycling
            communities competed to finish the individual group race for the
            fastest time. The second event was held openly in Pakuwon City,
            Surabaya on September 2022 as a criterium race. The categories were
            Women open, Men under 36 yo and Men above 36 yo.
          </div>
        </div>
      </div>
      <div className="our-gallery">
        <div className="section-title">OUR GALLERY</div>
        <div className="photo-container">
          {galleryItems.map((galleryItem, index) => (
            <div className="gallery-item">
              <img src={galleryItem.image} alt={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
