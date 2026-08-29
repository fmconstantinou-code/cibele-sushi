import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/config";
import { InstagramIcon } from "@/components/icons";

export default function InstagramCTA() {
  return (
    <div className="border-t border-line/60 bg-surface/40">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-5 py-16 text-center sm:py-20">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 text-accent">
          <InstagramIcon className="h-5 w-5" />
        </span>
        <h2 className="font-display text-3xl text-paper sm:text-4xl">Siga a Cibele Sushi</h2>
        <p className="text-muted">Acompanhe novidades e bastidores no Instagram.</p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-accent px-7 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent/10"
        >
          @{INSTAGRAM_HANDLE}
        </a>
      </div>
    </div>
  );
}
