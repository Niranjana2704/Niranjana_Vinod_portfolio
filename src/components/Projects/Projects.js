import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

// TODO: Add her project images to the Assets/Projects folder and update the imports
const blockchain = "https://placehold.co/800x600/5e3a73/ffffff?text=Blockchain+Auth";
const cascade = "https://placehold.co/800x600/5e3a73/ffffff?text=CASCADE+NGO+Web";
const homomorphic = "https://placehold.co/800x600/5e3a73/ffffff?text=Homomorphic+Ops";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={blockchain}
              isBlog={false}
              title="Decentralized Authentication"
              description="A decentralized authentication mechanism using Blockchain and Self-Sovereign Identity (SSI) to enhance cybersecurity, giving users control over their digital identities and reducing reliance on central authorities."
              ghLink="https://github.com/her-username/repo" // TODO: Add her Github link
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cascade}
              isBlog={false}
              title="CASCADE - NGO Connector"
              description="A Google Maps integrated website to help users find and connect with NGOs based on their specific needs, charitable goals, and location. The platform simplifies the process of finding and engaging with relevant organizations."
              ghLink="https://github.com/her-username/repo" // TODO: Add her Github link
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={homomorphic}
              isBlog={false}
              title="Homomorphic Block Ciphers"
              description="A research project exploring the feasibility of designing block ciphers that support homomorphic operations. This allows complex mathematical operations to be performed on encrypted data without compromising security."
              ghLink="https://github.com/her-username/repo" // TODO: Add her Github link
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;

