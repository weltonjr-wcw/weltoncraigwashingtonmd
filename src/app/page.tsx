import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Speaking from "@/components/Speaking";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Speaking />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-white/5 py-8 text-center text-sm text-muted">
        &copy; {new Date().getFullYear()} Welton Craig Washington, Jr., MD. All
        rights reserved.
      </footer>
    </>
  );
}
