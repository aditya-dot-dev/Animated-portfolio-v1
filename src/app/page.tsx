import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen selection:bg-white/30 text-white">
      <ScrollyCanvas />
      <Projects />
    </main>
  );
}
