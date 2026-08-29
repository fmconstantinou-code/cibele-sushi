import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, location, site } from "@/config";
import { contactUrl } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg text-paper">{site.name}</p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
        </div>

        <div className="flex flex-col gap-1 text-sm text-muted sm:items-end">
          <a href={contactUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
            WhatsApp · {WHATSAPP_DISPLAY}
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
            Instagram · @{INSTAGRAM_HANDLE}
          </a>
          {location.address && <span>{location.address}</span>}
        </div>
      </div>
    </footer>
  );
}
