import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer, Rings, GiantD } from "@/components/Brand";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/obrigado")({
  head: () => ({
    meta: [
      { title: "Obrigado pela inscrição! · Doutor do Seu Dinheiro" },
      { name: "description", content: "Sua inscrição para o webinário foi recebida." },
      { property: "og:title", content: "Obrigado pela inscrição!" },
      { property: "og:description", content: "Sua inscrição para o webinário foi recebida." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Obrigado,
});

function Obrigado() {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Header />
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden">
        <Rings className="-right-60 -top-60 h-[760px] w-[760px] text-forest" />
        <GiantD className="-bottom-24 -left-6 text-forest/[0.05]" />
        <div className="relative mx-auto max-w-2xl px-5 py-24 text-center">
          <Reveal>
            <div className="progress-track mx-auto mb-10 max-w-xs"><div className="progress-fill" /></div>
          </Reveal>
          <Reveal delay={100}><h1 className="text-4xl font-semibold text-forest md:text-6xl">Obrigado pela inscrição!</h1></Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-ink/70 md:text-xl">Sua inscrição para o webinário foi recebida.</p>
          </Reveal>
        </div>
      </section>
      <Footer />
    </div>
  );
}
