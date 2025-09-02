import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Niranjana Vinod </span>
            from India.
            <br />
            I am a Computer Science student at VIT Bhopal, specializing in Cybersecurity.
            <br />
            <br />
            Apart from coding, here are some other activities I enjoy!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Member of the iOS Club
            </li>
            <li className="about-activity">
              <ImPointRight /> Participating in exhibitions
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring new technologies
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Building secure solutions for a decentralized future."{" "}
          </p>
          <footer className="blockquote-footer">Niranjana</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;

