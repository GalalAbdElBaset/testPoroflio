"use client";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Contact from "./components/Contact";
import Service from "./components/Service";
import About from "./components/About";
import Project from "./components/Project";
export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <About/>
      <Service/>
      <Project/>
      <Contact />
      <Footer />
    </div>
  );
}
