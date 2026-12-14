import { useState } from "react";
import type { ReactNode } from "react";
import Monitor from "./components/Monitor/Monitor";
import Keyboard from "./components/Keyboard/Keyboard";
import Home from "./components/sections/Home";
import Placeholder from "./components/sections/Placeholder";
import type { SectionId } from "./types";

function App() {
  const [section, setSection] = useState<SectionId>("home");

  const views: Record<SectionId, ReactNode> = {
    home: <Home onNavigate={setSection} />,
    about: <Placeholder title="About" />,
    projects: <Placeholder title="Projects" />,
    lab: <Placeholder title="Lab" />,
    stack: <Placeholder title="Stack" />,
    contact: <Placeholder title="Contact" />,
  };

  return (
    <>
      <Monitor>{views[section]}</Monitor>
      <Keyboard active={section} onNavigate={setSection} />
    </>
  );
}

export default App;