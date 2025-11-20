import "./App.css";
import Navbar from "./components/Navbar/navbar";
import Hero from "./components/Hero/Hero";
import Skills from "./components/Skills/Skills";
import Project from "./components/Projects/Project";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Project />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
