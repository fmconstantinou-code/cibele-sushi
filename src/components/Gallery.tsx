import { gallery } from "@/data/gallery";
import { FishIcon } from "@/components/icons";

export default function Gallery() {
  return (
    <section id="galeria" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">Galeria</p>
        <h2 className="mt-3 font-display text-4xl text-paper sm:text-5xl">Um pouco do nosso sushi</h2>
      </header>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {gallery.map((item, index) => (
          <div
            key={item.id}
            className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-line/70 bg-surface"
          >
            {item.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <div
                className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted/60"
                style={{
                  background: `radial-gradient(circle at ${
                    index % 2 === 0 ? "30% 30%" : "70% 70%"
                  }, var(--surface-2), var(--surface))`,
                }}
              >
                <FishIcon className="h-6 w-6" />
                <span className="text-[11px] tracking-wide">Foto em breve</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
