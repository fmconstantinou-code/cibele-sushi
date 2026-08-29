"use client";

import { useState } from "react";
import { categories, menu } from "@/data/menu";
import MenuCard from "@/components/MenuCard";

export default function MenuSection() {
  const [active, setActive] = useState(categories[0].id);

  const items = menu.filter((item) => item.category === active);

  return (
    <section id="cardapio" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">Cardápio</p>
        <h2 className="mt-3 font-display text-4xl text-paper sm:text-5xl">Nosso Cardápio</h2>
      </header>

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {categories.map((category) => {
          const isActive = category.id === active;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              aria-pressed={isActive}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "border-accent bg-accent text-paper"
                  : "border-line text-muted hover:border-accent/50 hover:text-paper"
              }`}
            >
              <span className="mr-1.5">{category.emoji}</span>
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
