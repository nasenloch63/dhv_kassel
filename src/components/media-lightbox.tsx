"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from "lucide-react";
import type { MediaAsset } from "@/data/content";

export function MediaGalleryGrid({
  items,
  title = "Living Soil Crew",
}: {
  items: MediaAsset[];
  title?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () => setActiveIndex(i => (i === null ? null : (i - 1 + items.length) % items.length)),
    [items.length],
  );
  const next = useCallback(
    () => setActiveIndex(i => (i === null ? null : (i + 1) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft") prev();
      else if (event.key === "ArrowRight") next();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  if (!items.length) return null;

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section className="report-media">
      <h2>{title}</h2>
      <div className={`media-gallery ${items.length === 1 ? "single" : ""}`}>
        {items.map((item, idx) => (
          <figure key={item.src}>
            <button
              type="button"
              className="gallery-trigger"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${item.alt} vergrößert ansehen`}
            >
              <div
                className={`gallery-image ${item.src.startsWith("/images/events/") ? "event-gallery-image" : ""}`}
                style={
                  item.src.startsWith("/images/events/")
                    ? { aspectRatio: `${item.width} / ${item.height}` }
                    : undefined
                }
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, 700px"
                  style={{ objectFit: item.fit ?? "cover" }}
                />
                <span className="gallery-zoom-hint" aria-hidden="true">
                  <Maximize2 size={15} />
                </span>
              </div>
            </button>
            <figcaption>
              {item.caption}
              <span>{item.credit}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {current && activeIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
        >
          <div className="lightbox-dialog" onClick={event => event.stopPropagation()}>
            <div className="lightbox-toolbar">
              <span className="lightbox-counter">
                {activeIndex + 1} / {items.length}
              </span>
              <div className="lightbox-toolbar-actions">
                <a
                  href={current.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lightbox-icon-btn"
                  aria-label="Originalbild in neuem Tab öffnen"
                  title="Original öffnen"
                >
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={close}
                  aria-label="Ansicht schließen"
                  title="Schließen (Esc)"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              {items.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav prev"
                  onClick={prev}
                  aria-label="Vorheriges Foto"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
              )}

              <div className="lightbox-image-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={current.src} alt={current.alt} className="lightbox-image" />
              </div>

              {items.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav next"
                  onClick={next}
                  aria-label="Nächstes Foto"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="lightbox-caption">
              <p>{current.caption}</p>
              <span>{current.credit}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
