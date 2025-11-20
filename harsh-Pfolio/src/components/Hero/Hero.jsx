import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img src="/portfolio.jpg" alt="Harshendra Suvarna" />
        </motion.div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Hello, I'm <span className="highlight">Harshendra Suvarna</span>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Frontend Developer | React Enthusiast
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            I am passionate about web development and have expertise in a range
            of technologies including React, Html, CSS, Bootstrap, JavaScript
            and PHP.
            <br />
            Throughout my web development journey, I have consistently sought
            opportunities to learn, adapt, and grow. The world of web
            development is constantly evolving, with new frameworks, tools, and
            best practices emerging regularly. I am always eager to stay
            up-to-date with the latest trends in technology, whether it's
            exploring new JavaScript libraries, delving into backend
            technologies, or learning about the latest design patterns..
          </motion.p>
          <motion.a
            href="/Harshresume.pdf"
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            transition={{ delay: 1 }}
          >
            Hire Me 📄
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
