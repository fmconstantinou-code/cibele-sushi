import { WHATSAPP_DISPLAY, location } from "@/config";
import { contactUrl } from "@/lib/whatsapp";

export default function Location() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">Contato</p>
        <h2 className="mt-3 font-display text-4xl text-paper sm:text-5xl">Onde estamos</h2>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <dl className="grid grid-cols-1 gap-6 rounded-2xl border border-line/70 bg-surface p-7 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted">Endereço</dt>
            <dd className="mt-1.5 text-paper">
              {location.address ?? (
                <span className="text-muted">{location.addressPlaceholder}</span>
              )}
            </dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-muted">Horário</dt>
            <dd className="mt-1.5 text-paper">
              {location.hours ?? <span className="text-muted">{location.hoursPlaceholder}</span>}
            </dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-muted">Entrega</dt>
            <dd className="mt-1.5 text-paper">{location.deliveryNote}</dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-wide text-muted">WhatsApp</dt>
            <dd className="mt-1.5">
              <a href={contactUrl()} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                {WHATSAPP_DISPLAY}
              </a>
            </dd>
          </div>
        </dl>

        {/* Espaço reservado para o embed do Google Maps, assim que o endereço for definido. */}
        <div className="flex min-h-[16rem] items-center justify-center rounded-2xl border border-dashed border-line/70 bg-surface/40 text-center text-sm text-muted">
          {location.mapsEmbedUrl ? (
            <iframe
              src={location.mapsEmbedUrl}
              className="h-full w-full rounded-2xl"
              loading="lazy"
              title="Localização Cibele Sushi"
            />
          ) : (
            <p className="px-6">Mapa em breve, assim que o endereço for definido.</p>
          )}
        </div>
      </div>
    </div>
  );
}
