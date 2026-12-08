import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-doutor-dinheiro.png.asset.json";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/15 bg-[#213832]">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link to="/" aria-label="Doutor do Seu Dinheiro">
          <img src={logo.url} alt="Doutor do Seu Dinheiro" className="h-12 w-auto sm:h-14" />
        </Link>
        <a href="/#inscricao" className="btn-gold hidden sm:inline-flex !px-6 !py-3 text-sm">
          Quero minha vaga gratuita
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-forest-deep py-10 text-center text-sm text-mist/60">
      <img src={logo.url} alt="Doutor do Seu Dinheiro" className="mx-auto mb-4 h-10 w-auto opacity-90" />
      © {new Date().getFullYear()} Doutor do Seu Dinheiro · Evandro Fernandes, CFP®
    </footer>
  );
}

export function Rings({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div className="ring-spin absolute inset-0 rounded-full border-[70px] border-current opacity-[0.06]" />
      <div className="absolute inset-[22%] rounded-full border border-current opacity-20" />
    </div>
  );
}

export function GiantD({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`giant-d pointer-events-none absolute select-none ${className}`}>
      D
    </span>
  );
}

export function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-gold-light" : "text-gold-dark"}`}>
      <span className="h-px w-10 bg-current" />
      {children}
    </div>
  );
}
