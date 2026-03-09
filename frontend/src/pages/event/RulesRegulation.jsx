import React, { useState } from "react";
import "./RulesRegulation.css";

const RulesRegulation = () => {
  // State to control the visibility of each section
  const [isRulesOpen, setRulesOpen] = useState(false);
  const [isRegulationOpen, setRegulationOpen] = useState(false);
  const [isRacepackOpen, setRacepackOpen] = useState(false);

  return (
    <div className="rules-regulation-layout">
      <div className="rules-regulation-landing-bg">Rules & Regulation</div>

      {/* Rules Section */}
      <div className="rules">
        <div
          className="rules-section-title"
          onClick={() => setRulesOpen(!isRulesOpen)} // Toggle visibility
        >
          Rules {isRulesOpen ? "▲" : "▼"}
        </div>
        {isRulesOpen && (
          <div className="rules-description">
            <ol>
              <li>Participants must be at least 18 years old.</li>
              <li>
                Participants in the Men and Women Age Categories are only
                hobbyist participants (not athletes).
              </li>
              <li>
                <strong>Class Categories:</strong>
                <ul>
                  <li>
                    Men Age Categories:
                    <ul>
                      <li>18-29 years old</li>
                      <li>30-39 years old</li>
                      <li>40-49 years old</li>
                      <li>50 years old and above</li>
                    </ul>
                  </li>
                  <li>
                    Women Age Categories:
                    <ul>
                      <li>18-35 years old</li>
                      <li>36 years old and above</li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                The committee reserves the right to reassign participants who
                are found to be athletes under the wrong category. These
                participants must re-register in the athlete category.
              </li>
              <li>
                Registration can only be completed via the official Local Legend
                website:{" "}
                <a
                  href="https://www.locallegend.id"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.locallegend.id
                </a>{" "}
                or through other official methods released by the committee.
              </li>
              <li>
                Participants must attach an official health certificate signed
                and stamped by a Health agency/Health worker.
              </li>
              <li>
                All participants must follow the rules and regulations
                established by the committee.
              </li>
              <li>
                Registration closes will be announced later (TBA). Late
                registrations will not be accepted.
              </li>
              <li>
                Registrations are non-transferable and non-refundable for any
                reason.
              </li>
              <li>
                In case of force majeure, participants can join the next Local
                Legend without additional fees.
              </li>
              <li>
                Participants are responsible for the accuracy of the personal
                data provided. The committee can request additional information
                if required.
              </li>
            </ol>
          </div>
        )}
      </div>

      {/* Regulation Section */}
      <div className="regulation">
        <div
          className="rules-section-title"
          onClick={() => setRegulationOpen(!isRegulationOpen)} // Toggle visibility
        >
          Regulation {isRegulationOpen ? "▲" : "▼"}
        </div>
        {isRegulationOpen && (
          <div className="rules-description">
            <ol>
              <li>
                Short Route participants can use folding bicycles, mini velos,
                or road bikes. Long Route or KOM and QOM participants may only
                use road bikes with 700c tires. Motorbikes and e-bikes are not
                permitted.
              </li>
              <li>
                Safety is a priority:
                <ul>
                  <li>All participants must wear helmets.</li>
                  <li>Dangerous maneuvers are prohibited.</li>
                  <li>
                    Participants must prioritize collective safety during the
                    event.
                  </li>
                </ul>
              </li>
              <li>
                Participants are required to wear jerseys provided by the
                committee. Unauthorized jerseys or identification are not
                permitted. Racepacks used not under the registered participant's
                name can lead to disqualification.
              </li>
              <li>
                Participant number and bicycle number should be posted as per
                committee instructions, provided in the confirmation email.
              </li>
              <li>
                The speed at the start is determined by the commissaire. Before
                the KOM segment on the Long Route, participants must follow the
                Road Captain's guidance.
                <ul>
                  <li>Participants must not overtake the Road Captain.</li>
                </ul>
              </li>
              <li>
                All participants must start from the Gemilang Stadium.
                Evacuation by car or loading for any reason before the start
                will result in disqualification.
              </li>
              <li>
                KOM segment begins with a flying start. Early starters will be
                disqualified.
              </li>
              <li>
                Cut Off Time for all participants will be announced (TBA).
              </li>
              <li>
                The starting order from Gemilang Stadium will follow competition
                categories:
                <ul>
                  <li>Women Age Category 18-35, 36 Up</li>
                  <li>Men Age Category 18-29, 30-39, 40-49, 50 Up</li>
                </ul>
              </li>
              <li>
                All sanctions for violations are decided by the Commissioner and
                committee.
              </li>
              <li>
                Winners are based on the finish position in each category.
                Participants can appeal the results by paying a deposit of IDR
                500,000 and providing evidence.
              </li>
              <li>
                All participants have valid insurance for 1 x 24 hours. Any
                excess liability falls under personal responsibility.
              </li>
              <li>
                In case of event stoppage due to force majeure, the winner’s
                decision is final and made by the commissaire.
              </li>
              <li>
                The winner’s award ceremony must be attended by the concerned
                participant. Proper attire is required.
              </li>
              <li>
                The grand prize is exclusive to participants who have won 1st
                place twice in KOM and QOM. Only Indonesian citizens are
                eligible for the grand prize.
              </li>
              <li>
                The committee is not liable for any damage or loss of
                participants' belongings during the event.
              </li>
              <li>
                The committee can adjust participant categories if needed.
                Changes will be communicated via official channels.
              </li>
              <li>
                Further regulations or changes will be announced via email and
                other official media if necessary.
              </li>
            </ol>
          </div>
        )}
      </div>

      {/* Racepack Collection Section */}
      <div className="racepack-collection">
        <div
          className="rules-section-title"
          onClick={() => setRacepackOpen(!isRacepackOpen)} // Toggle visibility
        >
          Racepack Collection {isRacepackOpen ? "▲" : "▼"}
        </div>
        {isRacepackOpen && (
          <div className="rules-description">
            <ol>
              <li>
                Racepack collection date will be announced (TBA) by providing:
                <ul>
                  <li>Registered email confirmation</li>
                  <li>A health certificate</li>
                  <li>ID card, passport, or KITAS</li>
                </ul>
              </li>
              <li>
                Racepack can be collected for a group (up to 5 registered
                participants) by providing:
                <ul>
                  <li>Registered email confirmations for all participants</li>
                  <li>Health certificates for each participant</li>
                  <li>ID card, passport, or KITAS for each participant</li>
                </ul>
              </li>
              <li>Committee regulations are final and cannot be contested.</li>
              <li>
                Racepack collection must be carried out in an orderly manner,
                following the flow established by the committee.
              </li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};

export default RulesRegulation;
