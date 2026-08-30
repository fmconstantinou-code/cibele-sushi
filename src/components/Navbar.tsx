"use client";

import { useState } from "react";
import { nav, site } from "@/config";
import { generalOrderUrl } from "@/lib/whatsapp";
import { CloseIcon, MenuIcon } from "@/components/icons";
import CartButton from "@/components/cart/CartButton";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-line/60 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="font-display text-lg tracking-wide text-paper">
          {site.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-paper"
            >
              {item.label}
            </a>
          ))}
          <a
            href={generalOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent-2"
          >
            Pedir agora
          </a>
          <CartButton />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <CartButton />
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center text-paper"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line/60 bg-ink px-5 pb-5 md:hidden">
          <ul className="flex flex-col gap-1 pt-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-base text-paper/90 hover:bg-surface"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={generalOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-accent px-5 py-3 text-center text-base font-medium text-paper"
              >
                Pedir agora
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
