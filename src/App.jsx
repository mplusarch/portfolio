// src/App.jsx
import React from "react";
import NavBar from "./components/NavBar";
import CarouselHero from "./components/CarouselHero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Team from "./components/Team";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import AboutUs from "./components/About";

function App() {
  return (
    <div className="font-sans antialiased">
      <NavBar />
      <main className="pt-20">
        <CarouselHero />
        <AboutUs />
        <Services />
        <Projects />
        <Team />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
