import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Header, Footer, Rings, GiantD } from "@/components/Brand";
import { Reveal } from "@/components/Reveal";

// Troque pelo link real do grupo do WhatsApp.
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/";

export const Route = createFileRoute("/obrigado")({
  head: () => ({
    meta: [
      { title: "Falta só um passo! · Doutor do Seu Dinheiro" },
      { name: "description", content: "Entre no grupo do WhatsApp para receber o link do webinário de 10/12, às 20h." },
      { property: "og:title", content: "Falta só um passo!" },
      { property: "og:description", content: "Entre no grupo do WhatsApp para receber o link do webinário." },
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
          <Reveal delay={100}><h1 className="text-4xl font-semibold text-forest md:text-6xl">Falta só um passo!</h1></Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-ink/70 md:text-xl">Entre no grupo do WhatsApp para receber o link do webinário de 10/12, às 20h.</p>
          </Reveal>
          <Reveal delay={300}>
            <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold mt-10">
              <MessageCircle className="icon-wiggle h-5 w-5" /> Entrar no grupo do webinário
            </a>
          </Reveal>
        </div>
      </section>
      <Footer />
    </div>
  );
}
