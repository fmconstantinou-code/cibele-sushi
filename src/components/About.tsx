import { about, highlights } from "@/config";
import { ChopsticksIcon, FishIcon, HeartIcon } from "@/components/icons";

const iconByKey = {
  fish: FishIcon,
  heart: HeartIcon,
  chopsticks: ChopsticksIcon,
};

export default function About() {
  return (
    <section id="sobre" className="border-t border-line/60 bg-surface/40">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-28">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">{about.heading}</p>
        <p className="mt-6 text-balance font-display text-2xl leading-relaxed text-paper sm:text-3xl">
          {about.text}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {highlights.map((item) => {
            const Icon = iconByKey[item.icon as keyof typeof iconByKey];
            return (
              <div key={item.label} className="flex flex-col items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-sm text-muted">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
