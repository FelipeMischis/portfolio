import { useState } from "react";
import type { ReactNode } from "react";
import Monitor from "./components/Monitor/Monitor";
import Keyboard from "./components/Keyboard/Keyboard";
import Home from "./components/sections/Home";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Lab from "./components/sections/Lab";
import Stack from "./components/sections/Stack";
import Contact from "./components/sections/Contact";
import type { SectionId } from "./types";

function App() {
  const [section, setSection] = useState<SectionId>("home");

  const views: Record<SectionId, ReactNode> = {
    home: <Home onNavigate={setSection} />,
    about: <About />,
    projects: <Projects />,
    lab: <Lab />,
    stack: <Stack />,
    contact: <Contact />,
  };

  return (
    <>
      <Monitor>{views[section]}</Monitor>
      <Keyboard active={section} onNavigate={setSection} />
    </>
  );
}

export default App;