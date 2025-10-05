"use client";
import Hero from "../components/Hero";
import About from "../components/About";
// import Makerspace from "../components/Makerspace";
import Programs from "../components/Programs";
import Footer from "../components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Programs />
      <Footer />
    </div>
  );
}