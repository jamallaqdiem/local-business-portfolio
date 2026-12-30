import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustStrip } from "./components/TrustStrip";
import { Demos } from "./components/Demos";
import { Pricing } from "./components/Pricing";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";

export function App() {
  const [selectedStyle, setSelectedStyle] = useState("");
  const [requestTick, setRequestTick] = useState(0);

  function handleRequestStyle(styleTitle: string) {
    setSelectedStyle(styleTitle);
    setRequestTick((t) => t + 1);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Demos onRequestStyle={handleRequestStyle} />
        <Pricing />
        <Experience />
        <Contact prefilledStyle={selectedStyle} requestTick={requestTick} />
      </main>
    </div>
  );
}
export default App;
