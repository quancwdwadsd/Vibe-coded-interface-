'use client';

import { VistaGalleryItemCard } from '@/components/vista/vista-gallery-item';
import type { VistaGalleryItem } from '@/lib/vista-data';

interface VistaGalleryGridProps {
  items: VistaGalleryItem[];
  animateIn?: boolean;
}

export function VistaGalleryGrid({
  items,
  animateIn = false,
}: VistaGalleryGridProps) {
  if (items.length === 0) {
    return (
      <div className="mb-20 flex min-h-48 items-center justify-center rounded-lg border border-border-subtle bg-surface-glass md:mb-32">
        <p className="text-sm text-muted-soft">No gallery items to display.</p>
      </div>
    );
  }

  return (
    <div className="mb-20 grid grid-cols-1 gap-4 transition-opacity duration-300 md:mb-32 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
      {items.map((item) => (
        <VistaGalleryItemCard
          key={item.id}
          item={item}
          animateIn={animateIn}
        />
      ))}
    </div>
  );
}
