import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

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
      </main>
      <footer className="border-t border-white/10 py-6">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          <p className="meta">© {new Date().getFullYear()} Manan Jain · Jaipur, India</p>
          <a href="#home" className="text-sm text-muted transition-colors hover:text-lime">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
