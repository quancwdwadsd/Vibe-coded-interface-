'use client';

import { useEffect, useState } from 'react';

export function VistaCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px) and (pointer: fine)');

    const updateEnabled = () => setEnabled(media.matches);
    updateEnabled();
    media.addEventListener('change', updateEnabled);

    const handleMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      media.removeEventListener('change', updateEnabled);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[9999] hidden size-2 rounded-full bg-cursor-dot mix-blend-difference transition-transform duration-150 ease-out md:block"
      style={{
        left: position.x - 4,
        top: position.y - 4,
        transform: pressed ? 'scale(1.5)' : 'scale(1)',
      }}
    />
  );
}
