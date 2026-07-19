'use client';

import type { VistaTab } from '@/lib/vista-data';

interface VistaTabNavProps {
  activeTab: VistaTab;
  onTabChange: (tab: VistaTab) => void;
}

const tabs: { id: VistaTab; label: string }[] = [
  { id: 'main', label: 'Main' },
  { id: 'video', label: 'Video' },
  { id: 'image', label: 'Image' },
];

export function VistaTabNav({ activeTab, onTabChange }: VistaTabNavProps) {
  return (
    <nav
      aria-label="Gallery sections"
      className="fixed top-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border-faint bg-surface-glass px-2 py-1.5 backdrop-blur-xl md:gap-2"
    >
      <div role="tablist" className="flex items-center gap-1.5 md:gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`vista-panel-${tab.id}`}
              id={`vista-tab-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px md:px-5 ${
                isActive
                  ? 'bg-surface-tab-active text-surface-tab-active-text shadow-[0_4px_24px_rgba(0,0,0,0.15)]'
                  : 'border border-border-faint bg-surface-tab-inactive text-muted hover:bg-surface-tab-hover hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
