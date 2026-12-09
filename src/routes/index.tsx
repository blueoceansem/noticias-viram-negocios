import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Newspaper, CalendarClock, Smartphone, Hourglass, CheckCircle2, ArrowRight, Radio, CalendarDays, Clock, ShieldCheck, Landmark, GraduationCap } from "lucide-react";
import { Header, Footer, Rings, GiantD, Eyebrow } from "@/components/Brand";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Webinário gratuito · Doutor do Seu Dinheiro" },
      { name: "description", content: "Evandro Fernandes, ex-bancário e CFP®, mostra ao vivo como transformar notícia, vencimento e “vou pensar” em captação. 17/12 às 20h." },
      { property: "og:title", content: "Bancário, dezembro é a meta mais pesada do ano." },
      { property: "og:description", content: "Webinário gratuito e ao vivo · 17 de dezembro · 20h" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WHATSAPP_GROUP_URL = import.meta.env.VITE_WHATSAPP_GROUP_URL;
const SIGNUP_WEBHOOK_URL = import.meta.env.VITE_SIGNUP_WEBHOOK_URL;

const CTA = "Quero minha vaga gratuita";

const pains = [
  { icon: Newspaper, text: "A notícia chega, mas não vira conversa com o cliente." },
  { icon: CalendarClock, text: "A aplicação vence, e o cliente já fechou com outro banco." },
  { icon: Smartphone, text: "O cliente manda o print de uma taxa maior." },
  { icon: Hourglass, text: "O “vou pensar” fica sem data e não fecha no mês." },
];

const learn = [
  "Como usar a notícia do dia para abordar o cliente certo.",
  "O que fazer antes do vencimento.",
  "Como responder à oferta do concorrente sem brigar por taxa.",
  "Como transformar “vou pensar” em retorno com data.",
];

function Index() {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-cream">
        <Rings className="-right-60 -top-60 h-[760px] w-[760px] text-forest" />
        <GiantD className="-bottom-24 right-4 text-forest/[0.05] hidden md:block" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:py-16">
          <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/70 px-4 py-2 text-xs font-semibold text-forest shadow-sm sm:text-sm">
              <span className="live-dot" /> Webinário gratuito e ao vivo · 17 de dezembro · 20h
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-forest sm:text-5xl">
              Bancário, dezembro é <span className="font-light italic text-gold-dark">a meta mais pesada do ano.</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">
              Evandro Fernandes, ex-bancário e CFP®, mostra ao vivo como transformar notícia, vencimento e “vou pensar” em captação.
            </p>
          </Reveal>
          <Reveal delay={480}>
            <div className="mt-8 grid max-w-3xl grid-cols-1 border-t border-forest/15 sm:grid-cols-3">
              {[
                { icon: CalendarDays, big: "17/12", small: "quinta-feira de dezembro" },
                { icon: Clock, big: "20h", small: "horário de Brasília" },
                { icon: Radio, big: "Ao vivo", small: "e 100% gratuito" },
              ].map((s, i) => (
                <div key={s.big} className={`py-6 sm:px-6 ${i > 0 ? "sm:border-l border-forest/15" : "sm:pl-0"}`}>
                  <s.icon className="icon-float mb-3 h-6 w-6 text-gold-dark" style={{ animationDelay: `${i * 400}ms` }} />
                  <div className="text-3xl font-semibold text-forest">{s.big}</div>
                  <div className="text-sm text-ink/55">{s.small}</div>
                </div>
              ))}
            </div>
          </Reveal>
          </div>
          <div id="inscricao" className="scroll-mt-24">
            <img
              src="/evandro-webinario.jpeg"
              width={1024}
              height={1280}
              fetchPriority="high"
              alt="Evandro Fernandes, apresentador do webinário"
              className="aspect-[16/9] w-full rounded-3xl object-cover object-[50%_33%]"
            />
            <SignupForm />
          </div>
        </div>
      </section>

      {/* DORES */}
      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal><Eyebrow>O problema</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight text-forest md:text-5xl">Onde a sua captação está escapando</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {pains.map((p, i) => (
              <Reveal key={p.text} delay={i * 120}>
                <div className="pain-card group h-full">
                  <div className="flex items-start gap-5">
                    <div className="icon-badge"><p.icon className="h-6 w-6 icon-wiggle" /></div>
                    <div>
                      <div className="mb-2 text-xs font-semibold tracking-[0.2em] text-gold-dark">0{i + 1}</div>
                      <p className="text-lg font-medium leading-snug text-forest">{p.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APRENDER — quebra escura */}
      <section className="relative overflow-hidden bg-forest py-24 text-mist md:py-32">
        <Rings className="-left-72 top-10 h-[700px] w-[700px] text-gold" />
        <GiantD className="-right-10 -top-20 text-gold/[0.06]" />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <Reveal><Eyebrow light>O que você vai aprender</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 text-3xl font-semibold leading-tight text-white md:text-5xl">
                Notícia todo mundo tem. <span className="font-light italic text-gold-light">Você vai aprender a transformar em negócio.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}><a href="#inscricao" className="btn-gold mt-10">{CTA} <ArrowRight className="h-5 w-5 icon-nudge" /></a></Reveal>
          </div>
          <ul className="space-y-4">
            {learn.map((l, i) => (
              <Reveal key={l} delay={i * 130}>
                <li className="learn-item">
                  <CheckCircle2 className="icon-pop h-7 w-7 shrink-0 text-gold" style={{ animationDelay: `${i * 300}ms` }} />
                  <span className="text-lg text-white/90">{l}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* QUEM APRESENTA */}
      <section className="relative overflow-hidden bg-cream py-24 md:py-32">
        <Rings className="-right-64 -bottom-64 h-[640px] w-[640px] text-forest" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="presenter-card">
              <GiantD className="-bottom-16 -right-6 text-gold/[0.12] !text-[22rem]" />
              <div className="relative">
                <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">Apresentador</div>
                <div className="mt-4 text-4xl font-semibold text-white">Evandro<br />Fernandes</div>
                <div className="mt-8 space-y-4">
                  {[{ icon: Landmark, t: "5 anos dentro de banco" }, { icon: GraduationCap, t: "CFP®" }, { icon: ShieldCheck, t: "Consultor CVM" }].map((b, i) => (
                    <div key={b.t} className="flex items-center gap-3 text-white/85">
                      <b.icon className="icon-float h-5 w-5 text-gold" style={{ animationDelay: `${i * 500}ms` }} /> {b.t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal><Eyebrow>Quem apresenta</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className="mt-5 text-3xl font-semibold text-forest md:text-5xl">Com Evandro Fernandes</h2></Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-lg leading-relaxed text-ink/70 md:text-xl">
                5 anos dentro de banco. CFP®, consultor CVM e mentor de bancários que querem bater meta usando as notícias da semana.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function SignupForm() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const fields = new FormData(e.currentTarget);
    const bancario = fields.get("bancario");
    if (bancario !== "Sim" && bancario !== "Não") return;

    if (!SIGNUP_WEBHOOK_URL || (bancario === "Sim" && !/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]+\/?$/.test(WHATSAPP_GROUP_URL ?? ""))) {
      setError("As inscrições estão temporariamente indisponíveis. Tente novamente mais tarde.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const response = await fetch(SIGNUP_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: fields.get("nome"), whatsapp: fields.get("whatsapp"), bancario }),
      });
      if (!response.ok) throw new Error("Falha no envio");
      if (bancario === "Sim") {
        window.location.assign(WHATSAPP_GROUP_URL);
      } else {
        await navigate({ to: "/obrigado" });
      }
    } catch {
      setError("Não foi possível concluir a inscrição. Tente novamente.");
      setLoading(false);
    }
  };
  return (
    <form onSubmit={onSubmit} className="mt-4 rounded-3xl border border-gold/20 bg-paper p-7 shadow-2xl md:p-10">
      <h2 className="mb-5 text-2xl font-semibold text-forest">Garanta sua vaga gratuita</h2>
      <div className="space-y-5">
        <label className="block">
          <span className="field-label">Nome</span>
          <input required name="nome" className="field" placeholder="Seu nome completo" />
        </label>
        <label className="block">
          <span className="field-label">WhatsApp</span>
          <input required name="whatsapp" inputMode="tel" minLength={14} value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} className="field" placeholder="(11) 99999-9999" />
        </label>
        <label className="block">
          <span className="field-label">Você é bancário?</span>
          <select required name="bancario" defaultValue="" className="field">
            <option value="" disabled>Selecione uma opção</option>
            <option>Sim</option>
            <option>Não</option>
          </select>
        </label>
      </div>
      <button type="submit" disabled={loading} className="btn-gold mt-8 w-full justify-center">{CTA} <ArrowRight className="h-5 w-5 icon-nudge" /></button>
      {error && <p role="alert" className="mt-4 text-center text-sm text-ink">{error}</p>}
    </form>
  );
}
