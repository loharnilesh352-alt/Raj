import React from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import Skills from './Components/Skills';
import Projects from './Components/Projects';
import { Contact, Footer } from './Components/Contact';


function App() {
    return (
        <div className="relative bg-zinc-950 text-zinc-100 selection:bg-brand-primary/30 selection:text-brand-primary">
            {/* Global Background Elements */}
            <div className="fixed inset-0 pointer-events-none -z-10">
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-brand-primary/5 to-transparent opacity-50" />
                <div className="absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-t from-brand-secondary/5 to-transparent opacity-30" />
            </div>

            <Navbar />

            <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}

export default App;
