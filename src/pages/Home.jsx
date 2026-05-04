import React from "react";
import Navbar from "../components/vidmk/Navbar";
import Hero from "../components/vidmk/Hero";
import Ticker from "../components/vidmk/Ticker";
import Pains from "../components/vidmk/Pains";
import Pains2 from "../components/vidmk/Pains2";
import Solutions from "../components/vidmk/Solutions";
import Cases from "../components/vidmk/Cases";
import Partners from "../components/vidmk/Partners";
import BusinessClubs from "../components/vidmk/BusinessClubs";
import Program from "../components/vidmk/Program";
import Networking from "../components/vidmk/Networking";
import InvestHall from "../components/vidmk/InvestHall";
import Speakers from "../components/vidmk/Speakers";
import Tickets from "../components/vidmk/Tickets";
import Stats from "../components/vidmk/Stats";
import FAQ from "../components/vidmk/FAQ";
import FinalCTA from "../components/vidmk/FinalCTA";
import Venue from "../components/vidmk/Venue";
import Footer from "../components/vidmk/Footer";

export default function Home() {
  return (
    <div className="font-text bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Ticker />
      <Pains />
      <Pains2 />
      <Solutions />
      <Cases />
      <Partners />
      <BusinessClubs />
      <Program />
      <Networking />
      <InvestHall />
      <Speakers />
      <Tickets />
      <Stats />
      <FAQ />
      <Venue />
      <FinalCTA />
      <Footer />
    </div>
  );
}