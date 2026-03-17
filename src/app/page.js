import Hero from "@/components/Hero/Hero";

export default function Home() {
  return (
    <main>
      <Hero />
     
      <section className="h-screen bg-black flex items-center justify-center">
        <h2 className="text-white text-2xl font-thin tracking-widest opacity-20">
          END OF JOURNEY
        </h2>
      </section>
    </main>
  );
}