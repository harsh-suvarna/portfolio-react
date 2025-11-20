import React from "react";
import "./Skills.css";

const Skills = () => {
  return (
    <>
      <h1 id="skills" className="head">
        Explore My Skills
      </h1>
      <div className="bars">
        <div className="skills">
          <h2>HTML</h2>
          <div className="progress-bar">
            <div className="html">
              <span>80%</span>
            </div>
          </div>
          <h2>CSS</h2>
          <div className="progress-bar">
            <div className="css">
              <span>70%</span>
            </div>
          </div>
          <h2>JAVASCRIPT</h2>
          <div className="progress-bar">
            <div className="javascript">
              <span>70%</span>
            </div>
          </div>
          <h2>REACT</h2>
          <div className="progress-bar">
            <div className="react">
              <span>60%</span>
            </div>
          </div>
          <h2>JAVA</h2>
          <div className="progress-bar">
            <div className="java">
              <span>70%</span>
            </div>
          </div>
          <h2>PYTHON</h2>
          <div className="progress-bar">
            <div className="python">
              <span>60%</span>
            </div>
          </div>
          <h2>BOOTSTRAP</h2>
          <div className="progress-bar">
            <div className="bootstrap">
              <span>40%</span>
            </div>
          </div>
          <h2>PHP</h2>
          <div className="progress-bar">
            <div className="php">
              <span>40%</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Skills;
