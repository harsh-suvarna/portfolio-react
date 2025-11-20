import React from "react";
import "./Contact.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <motion.h2
        className="contact-title"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false }}
      >
        Get In Touch
      </motion.h2>

      <motion.div
        className="contact-container"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="contact-info">
          <div className="social-links">
            <a
              href="https://github.com/harsh-suvarna"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
            >
              <FaGithub /> <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/harshendra-suvarna-869031232"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
            >
              <FaLinkedin /> <span>LinkedIn</span>
            </a>

            <a
              href="mailto:harshendrapoojary29355@gmail.com"
              className="icon-link"
            >
              <FaEnvelope /> <span>Email</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
