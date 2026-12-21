import React from "react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

export default function HomePage() {
    return (
        <main>
            <Hero/>
            <Services/>
            <About/>
            <Process/>
            <Faq/>
            <Contact/>
        </main>
    )
}
