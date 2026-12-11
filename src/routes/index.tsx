import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitSignup } from "@/lib/signup.functions";
import { trackSignupLead } from "@/lib/meta-pixel";
import { Newspaper, CalendarClock, Smartphone, Hourglass, CheckCircle2, ArrowRight, Radio, CalendarDays, Clock } from "lucide-react";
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

const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/E4sGXYkuhrcKApj3PsR4jq";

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
        <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-2 md:items-center xl:grid-cols-[1.15fr_0.85fr_1fr] xl:gap-6 xl:py-16">
          <div className="min-w-0">
          <Reveal delay={120}>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.12] text-forest sm:text-5xl xl:text-4xl">
              Bancário, dezembro é <span className="font-light italic text-gold-dark">a meta mais pesada do ano.</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">
              Evandro Fernandes, ex-bancário e CFP®, mostra ao vivo como transformar notícia, vencimento e “vou pensar” em captação.
            </p>
          </Reveal>
          <Reveal delay={480}>
            <div className="mt-8 grid max-w-3xl grid-cols-3 border-t border-forest/15">
              {[
                { icon: CalendarDays, big: "17/12", small: "quinta-feira de dezembro" },
                { icon: Clock, big: "20h", small: "horário de Brasília" },
                { icon: Radio, big: "Ao vivo", small: "e 100% gratuito" },
              ].map((s, i) => (
                <div key={s.big} className={`min-w-0 py-5 px-3 ${i > 0 ? "border-l border-forest/15" : "pl-0"}`}>
                  <s.icon className="icon-float mb-3 h-6 w-6 text-gold-dark" style={{ animationDelay: `${i * 400}ms` }} />
                  <div className="text-2xl font-semibold text-forest">{s.big}</div>
                  <div className="mt-1 text-xs leading-relaxed text-ink/55">{s.small}</div>
                </div>
              ))}
            </div>
          </Reveal>
          </div>
          <div className="hero-portrait relative mx-auto w-full max-w-sm self-end overflow-hidden md:self-center">
            <div aria-hidden className="absolute inset-x-8 bottom-0 h-3/4 rounded-t-full border border-gold/30 bg-forest/5" />
            <img
              src="/evandro-retrato.webp"
              width={800}
              height={1422}
              fetchPriority="high"
              alt="Evandro Fernandes, apresentador do webinário"
              className="relative h-full w-full object-contain object-top"
            />
          </div>
          <div id="inscricao" className="mx-auto w-full max-w-lg scroll-mt-24 md:col-span-2 xl:col-span-1">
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
  const sendSignup = useServerFn(submitSignup);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showGroupStep, setShowGroupStep] = useState(false);
  const groupButton = useRef<HTMLAnchorElement>(null);
  const redirectTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!showGroupStep) return;
    groupButton.current?.focus();
    redirectTimer.current = window.setTimeout(() => {
      window.location.assign(WHATSAPP_GROUP_URL);
    }, 3000);
    return () => window.clearTimeout(redirectTimer.current);
  }, [showGroupStep]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const fields = new FormData(e.currentTarget);
    const bancario = fields.get("bancario");
    if (bancario !== "Sim" && bancario !== "Não") return;

    setError("");
    setLoading(true);
    try {
      const params = new URLSearchParams(window.location.search);
      await sendSignup({
        data: {
          nome: String(fields.get("nome") ?? ""),
          whatsapp: String(fields.get("whatsapp") ?? ""),
          bancario,
          utm_source: (params.get("utm_source") ?? "").slice(0, 512),
          utm_medium: (params.get("utm_medium") ?? "").slice(0, 512),
          utm_campaign: (params.get("utm_campaign") ?? "").slice(0, 512),
          utm_content: (params.get("utm_content") ?? "").slice(0, 512),
        },
      });
      if (bancario === "Sim") {
        try {
          trackSignupLead();
        } catch {
          // A tracking error must not interrupt a confirmed signup.
        }
        setShowGroupStep(true);
      } else {
        await navigate({ to: "/obrigado" });
      }
    } catch {
      setError("Não foi possível concluir a inscrição. Tente novamente.");
      setLoading(false);
    }
  };
  if (showGroupStep) {
    return (
      <section aria-labelledby="group-step-title" className="rounded-3xl border border-gold/20 bg-paper p-7 text-center shadow-2xl md:p-8">
        <h2 id="group-step-title" className="text-xl font-semibold text-forest">
          ⚠️ Falta 1 passo: entre no grupo para garantir sua vaga.
        </h2>
        <p className="mt-3 text-ink">O link da aula só será enviado lá</p>
        <a
          ref={groupButton}
          href={WHATSAPP_GROUP_URL}
          onClick={() => window.clearTimeout(redirectTimer.current)}
          className="mt-6 flex w-full items-center justify-center rounded-full bg-green-700 px-5 py-4 font-semibold text-white transition-colors hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
        >
          Entrar no grupo agora
        </a>
      </section>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-gold/20 bg-paper p-7 shadow-2xl md:p-8">
      <div className="space-y-5">
        <label className="block">
          <span className="field-label">Nome</span>
          <input required name="nome" className="field" placeholder="Seu nome completo" />
        </label>
        <label className="block">
          <span className="field-label">WhatsApp</span>
          <input required name="whatsapp" inputMode="tel" minLength={14} value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} className="field" placeholder="(11) 99999-9999" />
        </label>
        <fieldset>
          <legend className="field-label">Você é bancário?</legend>
          <div className="grid grid-cols-2 gap-3">
            {["Sim", "Não"].map((option) => (
              <label key={option} className="field flex min-h-11 cursor-pointer items-center gap-2 has-[:checked]:border-gold">
                <input required type="radio" name="bancario" value={option} className="size-4 shrink-0 accent-forest" />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <button type="submit" disabled={loading} className="btn-gold mt-8 w-full justify-center">{CTA} <ArrowRight className="h-5 w-5 icon-nudge" /></button>
      {error && <p role="alert" className="mt-4 text-center text-sm text-ink">{error}</p>}
    </form>
  );
}
