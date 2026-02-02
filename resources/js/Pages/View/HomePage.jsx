import React from "react";
import HeroSection from "./Home/HeroSection";
import AboutSection from "./Home/AboutSection";
import ProgramSection from "./Home/ProgramSection";
import TestimonialSection from "./Home/TestimonialSection";



const Home = () => {
    return (
        <div className="bg-white text-gray-900">
            <HeroSection />
            <AboutSection />
            <ProgramSection />
            <TestimonialSection />
        </div>
    );
};

export default Home;
