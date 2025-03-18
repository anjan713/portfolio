import React from "react";
import Hero from "../../components/Hero/Hero.js";
import Contact from "../../components/Contact/Contact.js";

function Home() {
  return (
    <div className="home-page" style={{ padding: "20px 0" }}>
      <Hero />
      <Contact />
    </div>
  );
}

export default Home;
