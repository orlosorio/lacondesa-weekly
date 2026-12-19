"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Lang } from "@/lib/guide/places";

type Story = {
  href: string;
  image: string;
  mobile: string;
  district: string;
  neighborhood: string;
  description: string;
  title: string;
  emphasis: string;
};

export function Cover({ stories, lang }: { stories: Story[]; lang: Lang }) {
  const [current, setCurrent] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const es = lang === "es";
  function move(delta: number) {
    setCurrent((i) => (i + delta + stories.length) % stories.length);
  }
  return (
    <section
      className="cover-story shell"
      aria-label={es ? "Guías destacadas" : "Featured guides"}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        start.current =
          e.touches.length === 1
            ? { x: touch.clientX, y: touch.clientY }
            : null;
      }}
      onTouchEnd={(e) => {
        if (start.current === null) return;
        const touch = e.changedTouches[0];
        const delta = touch.clientX - start.current.x;
        if (
          Math.abs(delta) >
          Math.max(65, Math.abs(touch.clientY - start.current.y))
        )
          move(delta > 0 ? -1 : 1);
        start.current = null;
      }}
    >
      <Link
        className="cover-art"
        href={stories[current].href}
        tabIndex={-1}
        aria-hidden="true"
      >
        {stories.map((s, i) => (
          <div className="cover-frame" key={s.href} aria-hidden={i !== current}>
            <picture>
              <source media="(max-width: 600px)" srcSet={s.mobile} />
              <Image
                src={s.image}
                alt=""
                fill
                loading={i === 0 ? "eager" : "lazy"}
                unoptimized
                fetchPriority={i === 0 ? "high" : "low"}
              />
            </picture>
          </div>
        ))}
      </Link>
      <div className="cover-layout">
        <div aria-live="polite" aria-atomic className="cover-copy">
          <Link href={stories[current].neighborhood} className="cover-location">
            {stories[current].district}
          </Link>
          <Link href={stories[current].href} className="feature-link">
            <h2>
              {stories[current].title} <em>{stories[current].emphasis}</em>
            </h2>
            <p className="deck">{stories[current].description}</p>
            <span>
              {es ? "Leer la guía" : "Read the guide"}
              <ArrowRight size={20} strokeWidth={1.4} />
            </span>
          </Link>
        </div>
        <div className="issue-controls">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={es ? "Guía anterior" : "Previous guide"}
          >
            <ArrowLeft strokeWidth={1.4} />
          </button>
          <span>
            {current + 1} / {stories.length}
          </span>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={es ? "Siguiente guía" : "Next guide"}
          >
            <ArrowRight strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </section>
  );
}
