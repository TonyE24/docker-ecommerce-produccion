import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import { getPublicRepos } from "@/app/lib/getRepos";
import Contact from "@/components/Contact";

export default async function Home() {
  const dynamicProjects = await getPublicRepos("TonyE24").catch(() => []);
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <About />
      <Projects dynamicProjects={dynamicProjects} />
      <Contact />
    </div>
  );
}
