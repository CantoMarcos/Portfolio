import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black dark:bg-black dark:text-white">
      <div className="h-[84px]" />
      <Hero />
      <Skills />
      <Contact />
    </main>
  );
}
