import React, { useState } from "react";
import "./FAQ.css";

const FAQ = () => {
  // State to control the visibility of each question
  const [openQuestion, setOpenQuestion] = useState(null);

  // Toggle visibility of a question
  const toggleQuestion = (questionIndex) => {
    setOpenQuestion(openQuestion === questionIndex ? null : questionIndex);
  };

  return (
    <div className="faq-layout">
      <div className="faq-landing-bg">Frequently Asked Questions</div>

      <div className="faq-content">
        {/* FAQ Question 1 */}
        <div className="faq-question">
          <div
            className="faq-section-title"
            onClick={() => toggleQuestion(1)} // Toggle visibility
          >
            What is a Local Legend? {openQuestion === 1 ? "▲" : "▼"}
          </div>
          {openQuestion === 1 && (
            <div className="faq-description">
              Local Legend is a special Road Bike racing event that carries the
              KOM segment.
            </div>
          )}
        </div>

        {/* FAQ Question 2 */}
        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(2)}>
            When is Local Legend held? {openQuestion === 2 ? "▲" : "▼"}
          </div>
          {openQuestion === 2 && (
            <div className="faq-description">
              Local Legend 2025 will be held in Magelang, 28 June 2025. Starting
              at Gemilang Station, Magelang Regency.
            </div>
          )}
        </div>

        {/* FAQ Question 3 */}
        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(3)}>
            What is special about the Local Legend event?{" "}
            {openQuestion === 3 ? "▲" : "▼"}
          </div>
          {openQuestion === 3 && (
            <div className="faq-description">
              Participants will enjoy a beautiful and challenging route, in
              accordance with the tagline "Cycling between three mountains".
              Cyclists will pass a route with views of Mount Telomoyp, Mount
              Merbabu, and Mount Andong.
            </div>
          )}
        </div>

        {/* FAQ Question 4 */}
        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(4)}>
            How do I register? {openQuestion === 4 ? "▲" : "▼"}
          </div>
          {openQuestion === 4 && (
            <div className="faq-description">
              Prospective participants can click the "Register Now" button on
              the website www.locallegend.id.
            </div>
          )}
        </div>

        {/* FAQ Question 5 */}
        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(5)}>
            How many categories are there in Local Legend 2025?{" "}
            {openQuestion === 5 ? "▲" : "▼"}
          </div>
          {openQuestion === 5 && (
            <div className="faq-description">
              Specifically for the hobbyist category, there are 2 routes, namely
              Long (110 km with 2500 elevations) and Short (80 km with 1300
              elevations). Specifically for the Athletes category, they can only
              register in the Long category.
            </div>
          )}
        </div>

        {/* FAQ Question 6 */}
        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(6)}>
            What is the total distance in the Local Legend?{" "}
            {openQuestion === 6 ? "▲" : "▼"}
          </div>
          {openQuestion === 6 && (
            <div className="faq-description">
              There are 2 routes, namely Long (110 km with 2500 elevations) and
              Short (80 km with 1300 elevations).
            </div>
          )}
        </div>
        <div className="faq-question">
          <div
            className="faq-section-title"
            onClick={() => toggleQuestion(7)} // Toggle visibility
          >
            Is there a cut off time? {openQuestion === 7 ? "▲" : "▼"}
          </div>
          {openQuestion === 7 && (
            <div className="faq-description">Yes, 8 hours.</div>
          )}
        </div>

        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(8)}>
            Will Local Legend provide a medical team during the event?{" "}
            {openQuestion === 8 ? "▲" : "▼"}
          </div>
          {openQuestion === 8 && (
            <div className="faq-description">
              Local Legend is committed to all participants being protected by a
              medical team.
            </div>
          )}
        </div>

        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(9)}>
            Will Local Legend provide mechanics during the event?{" "}
            {openQuestion === 9 ? "▲" : "▼"}
          </div>
          {openQuestion === 9 && (
            <div className="faq-description">
              Local Legend is committed to providing mechanics along the route
              and at the event venue.
            </div>
          )}
        </div>

        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(10)}>
            Will Local Legend accommodate participants with a water station?{" "}
            {openQuestion === 10 ? "▲" : "▼"}
          </div>
          {openQuestion === 10 && (
            <div className="faq-description">
              Local Legend will facilitate water stations and feeding stations
              along the route
            </div>
          )}
        </div>

        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(11)}>
            Will participants get a Finisher Medal which is valid in all
            categories? {openQuestion === 11 ? "▲" : "▼"}
          </div>
          {openQuestion === 11 && (
            <div className="faq-description">
              Yes, with the condition of finishing under COT
            </div>
          )}
        </div>

        <div className="faq-question">
          <div className="faq-section-title" onClick={() => toggleQuestion(12)}>
            Are participants required to wear the 2025 Local Legend Jersey?{" "}
            {openQuestion === 12 ? "▲" : "▼"}
          </div>
          {openQuestion === 12 && (
            <div className="faq-description">Yes, mandatory.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
