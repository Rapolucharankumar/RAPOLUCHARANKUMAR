import Navbar  from "@/components/Navbar";
import Footer  from "@/components/Footer";
import Hero    from "@/sections/Hero";
import About   from "@/sections/About";
import Projects from "@/sections/Projects";
import Skills  from "@/sections/Skills";
import Journey from "@/sections/Journey";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ background: "var(--bg)" }}
    >
      <Navbar />

      <main className="flex-grow">
        <Hero    />
        <About   />
        <Projects />
        <Skills  />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
