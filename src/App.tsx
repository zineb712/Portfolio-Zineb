import Contact from "./components /Contact";
import Experience from "./components /Experience";
import Hero from "./components /Hero";
import Navbar from "./components /Navbar";
import Projects from "./components /Projects";
import Skills from "./components /Skills";

function App() {
  return (
    <div className="min-h-screen
      ounded-3xl p-[1px] bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900
      text-gray-900
      overflow-x-hidden">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </div>
    
  );
}

export default App;
