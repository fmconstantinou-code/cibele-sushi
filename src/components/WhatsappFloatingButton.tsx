import { generalOrderUrl } from "@/lib/whatsapp";
import { WhatsappIcon } from "@/components/icons";

export default function WhatsappFloatingButton() {
  return (
    <a
      href={generalOrderUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fazer pedido pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition-transform hover:scale-105 active:scale-95"
    >
      <WhatsappIcon className="h-7 w-7" />
    </a>
  );
}
