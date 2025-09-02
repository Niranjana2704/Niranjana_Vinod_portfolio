import React from "react";
import { Col, Row } from "react-bootstrap";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiPython,
} from "react-icons/di";
import {
  SiCss3,
  SiHtml5,
  SiMysql,
  SiOracle,
} from "react-icons/si";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";

function Techstack() {
  const skills = [
    { icon: <DiPython />, name: "Python" },
    { icon: <CgCPlusPlus />, name: "C++" },
    { icon: <DiJavascript1 />, name: "JavaScript" },
    { icon: <DiReact />, name: "React" },
    { icon: <SiHtml5 />, name: "HTML5" },
    { icon: <SiCss3 />, name: "CSS3" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <SiOracle />, name: "Oracle" },
  ];

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {skills.map((skill, index) => (
        <OverlayTrigger
          key={index}
          placement="top"
          overlay={<Tooltip id={`tooltip-skill-${index}`}>{skill.name}</Tooltip>}
        >
          <Col xs={4} md={2} className="tech-icons">
            {skill.icon}
          </Col>
        </OverlayTrigger>
      ))}
    </Row>
  );
}

export default Techstack;

