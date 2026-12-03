import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { nav } from "./data/portfolio";
import Contact from "./components/Contact";

const built = ["home", "about", "work", "skills"];

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
        {nav
          .filter((item) => !built.includes(item.id))
          .map((item) => (
            <section key={item.id} id={item.id} className="shell flex min-h-screen items-center border-b border-white/10">
              <h2 className="font-display text-display-lg">{item.label}</h2>
            </section>
          ))}
      </main>
    </>
  );
}