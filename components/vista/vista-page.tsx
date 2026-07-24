'use client';

import { useEffect, useRef, useState, TouchEvent, WheelEvent } from 'react';
import Image from 'next/image';
import { VistaCursor } from '@/components/vista/vista-cursor';
import { VistaGalleryGrid } from '@/components/vista/vista-gallery-grid';
import { VistaTabNav } from '@/components/vista/vista-tab-nav';
import {
  vistaHeroMedia,
  vistaImageGallery,
  vistaMainGallery,
  vistaTabMeta,
  vistaVideoGallery,
  type VistaMediaType,
  type VistaTab,
} from '@/lib/vista-data';

function useRevealOnExpand(expanded: boolean) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (expanded) {
      const timer = window.setTimeout(() => setRevealed(true), 100);
      return () => window.clearTimeout(timer);
    }

    setRevealed(false);
  }, [expanded]);

  return revealed;
}

export function VistaPage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState(false);
  const [touchStartY, setTouchStartY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [activeTab, setActiveTab] = useState<VistaTab>('main');
  const [mediaType, setMediaType] = useState<VistaMediaType>('image');
  const [heroMediaError, setHeroMediaError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);
  const galleryHeaderRefs = useRef<Record<VistaTab, HTMLHeadingElement | null>>({
    main: null,
    video: null,
    image: null,
  });

  const contentRevealed = useRevealOnExpand(mediaFullyExpanded);
  const hero = vistaHeroMedia[mediaType];
  const titleWords = hero.title.split(' ');
  const firstWord = titleWords[0] ?? '';
  const restOfTitle = titleWords.slice(1).join(' ');

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener('change', updateMotion);

    const updateMobile = () => setIsMobile(window.innerWidth < 768);
    updateMobile();
    window.addEventListener('resize', updateMobile);

    return () => {
      motionQuery.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', updateMobile);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      document.body.classList.remove('vista-locked');
      return;
    }

    if (!mediaFullyExpanded) {
      document.body.classList.add('vista-locked');
    } else {
      document.body.classList.remove('vista-locked');
    }

    return () => document.body.classList.remove('vista-locked');
  }, [mediaFullyExpanded, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setScrollProgress(1);
      setMediaFullyExpanded(true);
      return;
    }

    setScrollProgress(0);
    setMediaFullyExpanded(false);
    setHeroMediaError(false);
    window.scrollTo(0, 0);
  }, [mediaType, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const handleWheel = (event: WheelEvent) => {
      if (mediaFullyExpanded) {
        if (event.deltaY < 0 && window.scrollY <= 5) {
          event.preventDefault();
          setMediaFullyExpanded(false);
          setScrollProgress(0.99);
        }
        return;
      }

      event.preventDefault();
      const sensitivity = isMobile ? 0.0012 : 0.0009;
      const nextProgress = Math.min(
        Math.max(scrollProgress + event.deltaY * sensitivity, 0),
        1
      );
      setScrollProgress(nextProgress);

      if (nextProgress >= 1) {
        setMediaFullyExpanded(true);
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      setTouchStartY(event.touches[0].clientY);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!touchStartY) return;

      const touchY = event.touches[0].clientY;
      const deltaY = touchStartY - touchY;

      if (mediaFullyExpanded) {
        if (deltaY < -30 && window.scrollY <= 5) {
          event.preventDefault();
          setMediaFullyExpanded(false);
          setScrollProgress(0.99);
        }
        setTouchStartY(touchY);
        return;
      }

      event.preventDefault();
      const forwardFactor = isMobile ? 0.006 : 0.004;
      const backFactor = isMobile ? 0.009 : 0.007;
      const factor = deltaY > 0 ? forwardFactor : backFactor;
      const nextProgress = Math.min(
        Math.max(scrollProgress + deltaY * factor, 0),
        1
      );
      setScrollProgress(nextProgress);

      if (nextProgress >= 1) {
        setMediaFullyExpanded(true);
      }

      setTouchStartY(touchY);
    };

    const handleTouchEnd = () => setTouchStartY(0);

    const handleScroll = () => {
      if (!mediaFullyExpanded) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('wheel', handleWheel as unknown as EventListener, {
      passive: false,
    });
    window.addEventListener('scroll', handleScroll as EventListener);
    window.addEventListener(
      'touchstart',
      handleTouchStart as unknown as EventListener,
      { passive: false }
    );
    window.addEventListener(
      'touchmove',
      handleTouchMove as unknown as EventListener,
      { passive: false }
    );
    window.addEventListener('touchend', handleTouchEnd as EventListener);

    return () => {
      window.removeEventListener(
        'wheel',
        handleWheel as unknown as EventListener
      );
      window.removeEventListener('scroll', handleScroll as EventListener);
      window.removeEventListener(
        'touchstart',
        handleTouchStart as unknown as EventListener
      );
      window.removeEventListener(
        'touchmove',
        handleTouchMove as unknown as EventListener
      );
      window.removeEventListener('touchend', handleTouchEnd as EventListener);
    };
  }, [
    scrollProgress,
    mediaFullyExpanded,
    touchStartY,
    isMobile,
    reducedMotion,
  ]);

  const [viewport, setViewport] = useState({ width: 380, height: 500 });

  useEffect(() => {
    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const startWidth = isMobile ? 260 : 380;
  const startHeight = isMobile ? 340 : 500;
  const mediaWidth = startWidth + scrollProgress * (viewport.width - startWidth);
  const mediaHeight =
    startHeight + scrollProgress * (viewport.height - startHeight);

  const textFade = Math.max(0, 1 - scrollProgress * 2.5);
  const textScale = 1 - scrollProgress * 0.15;
  const moveDistance = scrollProgress * (isMobile ? 120 : 200);
  const scrollPromptOpacity = Math.max(0, 0.6 - scrollProgress * 4);
  const bgDim = 0.3 + scrollProgress * 0.7;
  const contentOpacity =
    scrollProgress > 0.85 ? (scrollProgress - 0.85) / 0.15 : 0;

  const handleTabChange = (tab: VistaTab) => {
    if (tab === activeTab) return;

    setActiveTab(tab);

    if (tab === 'video') {
      setMediaType('video');
    } else if (tab === 'image') {
      setMediaType('image');
    } else {
      setMediaType('image');
    }

    if (mediaFullyExpanded) {
      window.setTimeout(() => {
        const header = galleryHeaderRefs.current[tab];
        if (header) {
          const offset = header.getBoundingClientRect().top + window.scrollY - 120;
          window.scrollTo({ top: offset, behavior: 'smooth' });
        }
      }, 150);
    }
  };

  const renderHeroMedia = () => {
    // Hero center media — URLs come from lib/vista-data.ts → vistaHeroMedia
    if (heroMediaError) {
      return (
        <div className="flex size-full items-center justify-center rounded-lg bg-surface-tab-inactive">
          <p className="px-4 text-center text-sm text-muted-soft">
            Hero media failed to load
          </p>
        </div>
      );
    }

    if (mediaType === 'video') {
      return (
        <video
          key={hero.src}
          src={hero.src}
          poster={hero.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="block size-full object-cover"
          onError={() => setHeroMediaError(true)}
        />
      );
    }

    return (
      <Image
        key={hero.src}
        src={hero.src}
        alt={hero.title}
        fill
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
        onError={() => setHeroMediaError(true)}
      />
    );
  };

  const renderTabPanel = (tab: VistaTab, items: typeof vistaMainGallery) => {
    const meta = vistaTabMeta[tab];
    const isActive = activeTab === tab;

    // Only mount the active tab so gallery images actually load (hidden tabs block loading)
    if (!isActive) return null;

    return (
      <div
        key={tab}
        id={`vista-panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`vista-tab-${tab}`}
        className="vista-tab-panel active"
      >
        <div className="mb-8 md:mb-12">
          <p className="mb-4 text-xs font-light tracking-[0.3em] text-muted-subtle uppercase">
            {meta.eyebrow}
          </p>
          <h3
            ref={(node) => {
              galleryHeaderRefs.current[tab] = node;
            }}
            className="mb-4 font-serif text-2xl font-light text-foreground md:text-4xl"
          >
            {meta.heading}
          </h3>
          <p className="max-w-xl text-sm font-light text-muted-soft">
            {meta.description}
          </p>
        </div>

        <VistaGalleryGrid
          items={items}
          animateIn={contentRevealed}
        />
      </div>
    );
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
      <VistaCursor />

      <div
        aria-hidden="true"
        className="vista-grain fixed inset-0 z-[15]"
      />

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress * 100)}
        aria-label="Scroll expansion progress"
        className="fixed bottom-0 left-0 z-[60] h-0.5 bg-progress-fill transition-[width] duration-75 linear"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <VistaTabNav activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Hero background — change URL in lib/vista-data.ts → vistaHeroMedia.background */}
      <div aria-hidden="true" className="fixed inset-0 z-[5]">
        <Image
          src={hero.background}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover transition-[filter] duration-75"
          style={{ filter: `brightness(${1 - bgDim * 0.5})` }}
        />
      </div>

      <div aria-hidden="true" className="vista-vignette fixed inset-0 z-[10]" />

      <div
        className="pointer-events-none fixed top-1/2 left-1/2 z-[20] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg will-change-[width,height]"
        style={{ width: mediaWidth, height: mediaHeight }}
      >
        <div className="relative size-full">{renderHeroMedia()}</div>
      </div>

      <div
        className="pointer-events-none fixed inset-0 z-[25] flex flex-col items-center justify-center px-6"
        style={{
          opacity: textFade,
          transform: `scale(${textScale})`,
        }}
      >
        <div className="max-w-4xl text-center">
          <p className="mb-6 text-xs font-light tracking-[0.3em] text-muted uppercase md:text-sm">
            {hero.date}
          </p>
          <h1 className="mb-8 font-serif text-4xl leading-[0.95] font-light tracking-tight md:text-6xl lg:text-7xl xl:text-8xl">
            <span
              className="inline-block"
              style={{ transform: `translateX(-${moveDistance}px)` }}
            >
              {firstWord}
            </span>
            <span
              className="inline-block"
              style={{ transform: `translateX(${moveDistance * 0.6}px)` }}
            >
              {' '}
              {restOfTitle}
            </span>
          </h1>
          <p
            className="vista-scroll-indicator mt-12 text-xs font-light tracking-[0.2em] text-muted-soft uppercase md:text-sm"
            style={{ opacity: scrollPromptOpacity }}
          >
            Scroll to Expand
          </p>
        </div>
      </div>

      <div
        ref={contentRef}
        className="relative z-[30] min-h-screen bg-background pt-[110vh] md:pt-[105vh]"
        style={{
          // Fade in content as hero finishes expanding; stays visible once expanded
          opacity: reducedMotion || mediaFullyExpanded ? 1 : contentOpacity,
        }}
      >
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-32">
          <div
            className={`vista-content-reveal mb-16 md:mb-24 ${contentRevealed ? 'visible' : ''}`}
          >
            <p className="mb-6 text-xs font-light tracking-[0.3em] text-muted-subtle uppercase">
              ABOUT MY TEAM
            </p>
            <h2 className="mb-8 font-serif text-3xl leading-tight font-light text-foreground md:text-5xl lg:text-6xl">
              Đội Phero Quý
            </h2>
          </div>

          <div
            className={`vista-content-reveal mb-16 md:mb-24 ${contentRevealed ? 'visible' : ''}`}
          >
            <p className="max-w-3xl text-base leading-relaxed font-light text-muted-body md:text-lg">
              Đội Phero Quý là nơi quy tụ những người trẻ cùng chung một đức tin, một tinh thần phục vụ và một trái tim luôn hướng về Chúa. Với khẩu hiệu "Dũng Cảm", mỗi thành viên luôn sẵn sàng vượt qua thử thách, đồng hành cùng nhau và sống hết mình trong mọi hoạt động.

              Hưởng ứng chủ đề năm mục vụ "Anh em là môn đệ thừa sai", đội Phero Quý mong muốn trở thành những người môn đệ biết ra đi, biết yêu thương và biết lan tỏa Tin Mừng bằng chính đời sống của mình. Chúng mình tin rằng, với đức tin, lòng can đảm và tinh thần hiệp nhất, mỗi bước chân đều có thể trở thành một hành trình truyền giáo.
            </p>
          </div>

          <div
            className={`vista-content-reveal mb-16 h-px w-full bg-border-subtle md:mb-24 ${contentRevealed ? 'visible' : ''}`}
          />

          {renderTabPanel('main', vistaMainGallery)}
          {renderTabPanel('video', vistaVideoGallery)}
          {renderTabPanel('image', vistaImageGallery)}

          <div
            className={`vista-content-reveal border-t border-border-subtle pt-12 ${contentRevealed ? 'visible' : ''}`}
          >
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <p className="text-xs tracking-wider text-muted-faint uppercase">
                Team 5 gallery
              </p>
              <p className="text-xs text-muted-faint">Built with care</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
