import { site } from "@/config";
import { generalOrderUrl } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-16"
    >
      {/* fundo decorativo — sem fotos reais ainda; gradiente elegante + círculo (hinomaru) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,#241414_0%,var(--ink)_55%)]" />
        <div className="absolute right-[-10%] top-[8%] h-72 w-72 rounded-full bg-accent/25 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute left-[-15%] bottom-[-10%] h-72 w-72 rounded-full bg-accent-2/10 blur-3xl" />
        <div
          className="absolute right-[6%] top-1/2 hidden h-[26rem] w-[26rem] -translate-y-1/2 rounded-full border border-accent/30 sm:block"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">
          Restaurante Japonês
        </p>
        <h1 className="mt-4 font-display text-[3.2rem] leading-[1.05] text-paper sm:text-7xl">
          {site.name}
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted sm:text-xl">
          {site.tagline}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#cardapio"
            className="rounded-full bg-paper px-7 py-3.5 text-center text-sm font-medium tracking-wide text-ink transition-transform hover:scale-[1.02]"
          >
            Ver cardápio
          </a>
          <a
            href={generalOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-accent bg-accent/10 px-7 py-3.5 text-center text-sm font-medium tracking-wide text-paper transition-colors hover:bg-accent/20"
          >
            Fazer pedido
          </a>
        </div>
      </div>
    </section>
  );
}
