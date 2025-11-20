import React from "react";
import { motion } from "framer-motion";
import "./Project.css";

const projects = [
  {
    title: "Ice Cream Shop",
    description:
      "A complete ice cream ordering website with cart, orders, reviews, and admin panel.",
    gifSrc: "/gifs/icecreamrec.gif", // <-- your GIF here
  },
  {
    title: "V2G Interface",
    description:
      "Weather forecasting app using OpenWeatherMap API and responsive UI.",
    gifSrc: "/gifs/v2grec.gif",
  },
  {
    title: "Country Guide App",
    description: "Country guide website using API and responsive UI.",
    gifSrc: "/gifs/countryrec.gif", // <-- example GIF
  },
];

const Projects = () => {
  return (
    <motion.section
      className="projects"
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: false }}
    >
      <motion.h2
        className="section-title"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        My Projects
      </motion.h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: false }}
          >
            {/* 🎥 SHOW VIDEO IF videoSrc EXISTS */}
            {project.videoSrc ? (
              <video
                src={project.videoSrc}
                controls
                width="100%"
                height="auto"
                preload="metadata"
                muted
              />
            ) : (
              /* 🖼 SHOW GIF IF gifSrc EXISTS */
              <img
                src={project.gifSrc}
                alt={project.title}
                className="project-gif"
              />
            )}

            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;
