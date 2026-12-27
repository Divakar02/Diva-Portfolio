import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import {
  Navbar,
  Hero,
  About,
  Skills,
  Project,
  Research,
  Timeline,
  Achievements,
  Contact,
  Footer,
  CustomCursor,
  ResumeModal,
  ScrollProgressBar,
  BackToTop,
} from "./components";

const App = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-canvas text-ink antialiased selection:bg-accent/30">
          <ScrollProgressBar />
          <CustomCursor />

          <Navbar onOpenResume={() => setResumeOpen(true)} />

          <main>
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <About />
            <Skills />
            <Project />
            <Research />
            <Timeline />
            <Achievements />
            <Contact />
          </main>

          <Footer />
          <BackToTop />

          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
};

export default App;
