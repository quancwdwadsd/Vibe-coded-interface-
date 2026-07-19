'use client';

import { useEffect, useRef, useState } from 'react';
import type { VistaGalleryItem } from '@/lib/vista-data';

interface VistaGalleryItemCardProps {
  item: VistaGalleryItem;
  /** When true, animate in immediately (no scroll wait) */
  animateIn?: boolean;
}

export function VistaGalleryItemCard({
  item,
  animateIn = false,
}: VistaGalleryItemCardProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [visible, setVisible] = useState(animateIn);
  const [mediaError, setMediaError] = useState(false);
  const [mediaLoaded, setMediaLoaded] = useState(false);

  useEffect(() => {
    setMediaError(false);
    setMediaLoaded(false);
  }, [item.src]);

  useEffect(() => {
    if (animateIn) {
      setVisible(true);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!animateIn) setVisible(true);
            videoRef.current?.play().catch(() => undefined);
          } else {
            videoRef.current?.pause();
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 100px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [animateIn, item.id]);

  // Handle images that are already cached before onLoad fires
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setMediaLoaded(true);
    }
  }, [item.src]);

  const titleSize =
    item.aspect === 'aspect-[21/9]' || item.aspect === 'aspect-[2/1]'
      ? 'text-lg md:text-xl lg:text-2xl'
      : item.colSpan?.includes('col-span-2')
        ? 'text-lg md:text-xl'
        : 'text-lg';

  return (
    <button
      ref={ref}
      type="button"
      aria-label={`${item.title} — ${item.category}`}
      className={`vista-gallery-item group relative w-full cursor-pointer overflow-hidden rounded-lg text-left ${item.colSpan ?? ''} ${item.aspect} ${visible ? 'visible' : ''}`}
    >
      <div className="relative size-full min-h-0">
        {!mediaError ? (
          item.type === 'video' ? (
            <video
              ref={videoRef}
              src={item.src}
              muted
              loop
              playsInline
              preload="none"
              poster={item.poster}
              className="vista-gallery-img block size-full object-cover"
              onLoadedData={() => setMediaLoaded(true)}
              onError={() => setMediaError(true)}
            />
          ) : (
            // Native <img> — loads reliably without Next.js Image optimizer delays
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={imgRef}
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              className="vista-gallery-img block size-full object-cover"
              onLoad={() => setMediaLoaded(true)}
              onError={() => setMediaError(true)}
            />
          )
        ) : (
          <div className="flex size-full items-center justify-center bg-surface-tab-inactive px-4 text-center">
            <p className="text-sm text-muted-soft">Unable to load this media</p>
          </div>
        )}

        {!mediaLoaded && !mediaError && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[1] animate-pulse bg-surface-tab-inactive"
          />
        )}
      </div>

      <div className="vista-gallery-overlay absolute inset-0 z-[2] flex items-end bg-overlay-media p-5 md:p-6 lg:p-8">
        <div>
          <p className="mb-1 text-xs uppercase tracking-wider text-muted">
            {item.category}
          </p>
          <p className={`font-serif text-foreground ${titleSize}`}>
            {item.title}
          </p>
        </div>
      </div>
    </button>
  );
}
