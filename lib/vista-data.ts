/**
 * ============================================================
 *  VISTA — WHERE TO CHANGE ALL IMAGES & VIDEOS
 * ============================================================
 *
 *  HERO (top scroll-expansion area):
 *  └─ vistaHeroMedia ........... lines ~35–55
 *       • src ................. center image or video URL
 *       • poster .............. video thumbnail (video tab only)
 *       • background .......... full-screen backdrop behind hero
 *       • title / date ........ text shown over the hero
 *
 *  GALLERY (grid below the hero):
 *  └─ vistaMainGallery ....... mixed photos + videos (Main tab)
 *  └─ vistaVideoGallery ...... videos only (Video tab)
 *  └─ vistaImageGallery ...... photos only (Image tab)
 *
 *  Each gallery item fields:
 *       • src ................. image URL or .mp4 video URL
 *       • poster .............. video thumbnail (videos only)
 *       • alt ................. accessibility description
 *       • title / category .... label shown on hover
 *
 *  REMOTE IMAGE HOSTS:
 *  If you use a new domain (not images.unsplash.com), add it in:
 *  └─ next.config.ts → images.remotePatterns
 * ============================================================
 */

export type VistaTab = 'main' | 'video' | 'image';
export type VistaMediaType = 'video' | 'image';

export interface VistaHeroMedia {
  src: string;
  poster?: string;
  background: string;
  title: string;
  date: string;
}

export interface VistaGalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  category: string;
  title: string;
  colSpan?: string;
  aspect: string;
}

// ── HERO MEDIA ──────────────────────────────────────────────
// Change these URLs to swap the scroll-expansion hero content.
// Switch between tabs in the UI: Video tab → video hero, Image tab → image hero.
export const vistaHeroMedia: Record<VistaMediaType, VistaHeroMedia> = {
  video: {
    src: '/media/1784137947047_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137946770_6590310118843782991_6590310118843782991_25bc01ffeb27bb46289378561c4ba8c3.jpg',
    background:
      '/media/1784137946770_6590310118843782991_6590310118843782991_25bc01ffeb27bb46289378561c4ba8c3.jpg',
    title: 'Immersive Video Experience',
    date: 'Cosmic Journey',
  },
  image: {
    src: '/media/1784137947333_6590310118843782991_6590310118843782991_fc443b233a45370ac2c66b2dfcd58388.jpg',
    background:
      '/media/1784137947333_6590310118843782991_6590310118843782991_fc443b233a45370ac2c66b2dfcd58388.jpg',
    title: 'Dynamic Image Showcase',
    date: 'Underwater Adventure',
  },
};

// ── GALLERY: MAIN TAB ───────────────────────────────────────
// Mixed photos and videos shown when "Main" tab is selected.
export const vistaMainGallery: VistaGalleryItem[] = [
  {
    id: 'main-alpine',
    type: 'image',
    src: '/media/1784137947426_6590310118843782991_6590310118843782991_00efedf474fa619bae022e6fc784042d.jpg',
    alt: 'Mountain landscape at sunrise',
    category: 'Landscape',
    title: 'Alpine Morning',
    colSpan: 'md:col-span-2 lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-tidal',
    type: 'video',
    src: '/media/1784137946189_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137947506_6590310118843782991_6590310118843782991_39a24691a284a5054c1648dc755ac852.jpg',
    alt: 'Ocean waves rolling onto shore',
    category: 'Ocean',
    title: 'Tidal Rhythms',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'main-peak',
    type: 'image',
    src: '/media/1784137947669_6590310118843782991_6590310118843782991_252e90f1fdc086c7c8f045827744bbdc.jpg',
    alt: 'Snow-covered mountain peak',
    category: 'Summit',
    title: 'Peak Light',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'main-mist',
    type: 'image',
    src: '/media/1784137947745_6590310118843782991_6590310118843782991_d07cd0eceaad5e28dc4cadaeb9ec2888.jpg',
    alt: 'Forest valley covered in morning fog',
    category: 'Forest',
    title: 'Mist & Memory',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-cascade',
    type: 'video',
    src: '/media/1784137946285_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137948405_6590310118843782991_6590310118843782991_eb0fcb755569454e0145308c1f45ca72.jpg',
    alt: 'Waterfall flowing through a lush forest',
    category: 'Waterfall',
    title: 'Cascading Light',
    colSpan: 'md:col-span-2 lg:col-span-3',
    aspect: 'aspect-[21/9]',
  },
  {
    id: 'main-lake',
    type: 'image',
    src: '/media/1784137948507_6590310118843782991_6590310118843782991_0ef58d000e2e7448506bd69309bb3787.jpg',
    alt: 'Calm lake reflecting mountains',
    category: 'Lake',
    title: 'Still Waters',
    aspect: 'aspect-square',
  },
  {
    id: 'main-hills',
    type: 'image',
    src: '/media/1784137948596_6590310118843782991_6590310118843782991_9a8e8b11e4530b919b5aab0ad59e636f.jpg',
    alt: 'Rolling green hills under soft light',
    category: 'Hills',
    title: 'Rolling Green',
    aspect: 'aspect-square',
  },
  {
    id: 'main-coast',
    type: 'image',
    src: '/media/1784137948988_6590310118843782991_6590310118843782991_297e95461148e04dc6c9643a82e26626.jpg',
    alt: 'Rocky coastline at dusk',
    category: 'Coast',
    title: 'Edge of the World',
    aspect: 'aspect-square',
  },
  {
    id: 'main-night',
    type: 'image',
    src: '/media/1784137949083_6590310118843782991_6590310118843782991_ed8a5a0dcfe72b9a32b3493a8825ba34.jpg',
    alt: 'Starry night sky over silhouetted trees',
    category: 'Night Sky',
    title: 'Infinite Darkness',
    colSpan: 'md:col-span-2 lg:col-span-3',
    aspect: 'aspect-[2/1]',
  },
];

// ── GALLERY: VIDEO TAB ──────────────────────────────────────
export const vistaVideoGallery: VistaGalleryItem[] = [
  {
    id: 'video-tidal',
    type: 'video',
    src: '/media/1784137946387_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949156_6590310118843782991_6590310118843782991_fba4c410f022300b94d9254290fa5d30.jpg',
    alt: 'Ocean waves in motion',
    category: 'Ocean',
    title: 'Tidal Rhythms',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-cascade',
    type: 'video',
    src: '/media/1784137946480_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949242_6590310118843782991_6590310118843782991_d72405a67b610dbf12532c2850f4f30a.jpg',
    alt: 'Forest waterfall',
    category: 'Waterfall',
    title: 'Cascading Light',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-stream',
    type: 'video',
    src: '/media/1784137946564_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949320_6590310118843782991_6590310118843782991_2c87e17f0b38594d5a8fdf4ee72a3492.jpg',
    alt: 'Sunlit forest stream',
    category: 'Stream',
    title: 'Sunlit Current',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-bloom',
    type: 'video',
    src: '/media/1784137946673_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949398_6590310118843782991_6590310118843782991_5c240e47c27cccde8cde4fc628d01a9b.jpg',
    alt: 'Tree with yellow blossoms',
    category: 'Nature',
    title: 'Golden Bloom',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-city',
    type: 'video',
    src: '/media/1784137946866_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949573_6590310118843782991_6590310118843782991_c686f140a1bbe2b20742938b7c3069fe.jpg',
    alt: 'City traffic at night from above',
    category: 'Urban',
    title: 'City Pulse',
    colSpan: 'md:col-span-2',
    aspect: 'aspect-[21/9]',
  },
  {
    id: 'video-clouds',
    type: 'video',
    src: '/media/1784137946953_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949820_6590310118843782991_6590310118843782991_ad1a75a5138bb956b0eb843cd2f37ba7.jpg',
    alt: 'Clouds drifting across blue sky',
    category: 'Sky',
    title: 'Drifting Clouds',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-sunset',
    type: 'video',
    src: '/media/1784137947047_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137946770_6590310118843782991_6590310118843782991_25bc01ffeb27bb46289378561c4ba8c3.jpg',
    alt: 'Sunset over calm sea',
    category: 'Sunset',
    title: 'Horizon Glow',
    aspect: 'aspect-[16/9]',
  },
];

// ── GALLERY: IMAGE TAB ──────────────────────────────────────
export const vistaImageGallery: VistaGalleryItem[] = [
  {
    id: 'image-alpine',
    type: 'image',
    src: '/media/1784137947426_6590310118843782991_6590310118843782991_00efedf474fa619bae022e6fc784042d.jpg',
    alt: 'Mountain landscape at sunrise',
    category: 'Landscape',
    title: 'Alpine Morning',
    colSpan: 'md:col-span-2 lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'image-peak',
    type: 'image',
    src: '/media/1784137947669_6590310118843782991_6590310118843782991_252e90f1fdc086c7c8f045827744bbdc.jpg',
    alt: 'Mountain peak in alpine light',
    category: 'Summit',
    title: 'Peak Light',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-mist',
    type: 'image',
    src: '/media/1784137947745_6590310118843782991_6590310118843782991_d07cd0eceaad5e28dc4cadaeb9ec2888.jpg',
    alt: 'Fog rolling through forest valley',
    category: 'Forest',
    title: 'Mist & Memory',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-lake',
    type: 'image',
    src: '/media/1784137948507_6590310118843782991_6590310118843782991_0ef58d000e2e7448506bd69309bb3787.jpg',
    alt: 'Lake reflecting surrounding peaks',
    category: 'Lake',
    title: 'Still Waters',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-night',
    type: 'image',
    src: '/media/1784137949083_6590310118843782991_6590310118843782991_ed8a5a0dcfe72b9a32b3493a8825ba34.jpg',
    alt: 'Stars over a dark forest canopy',
    category: 'Night Sky',
    title: 'Infinite Darkness',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'image-hills',
    type: 'image',
    src: '/media/1784137948596_6590310118843782991_6590310118843782991_9a8e8b11e4530b919b5aab0ad59e636f.jpg',
    alt: 'Green hills stretching to the horizon',
    category: 'Hills',
    title: 'Rolling Green',
    aspect: 'aspect-square',
  },
  {
    id: 'image-coast',
    type: 'image',
    src: '/media/1784137948988_6590310118843782991_6590310118843782991_297e95461148e04dc6c9643a82e26626.jpg',
    alt: 'Dramatic coastal cliffs',
    category: 'Coast',
    title: 'Edge of the World',
    aspect: 'aspect-square',
  },
  {
    id: 'image-waterfall',
    type: 'image',
    src: '/media/1784137947333_6590310118843782991_6590310118843782991_fc443b233a45370ac2c66b2dfcd58388.jpg',
    alt: 'Waterfall surrounded by mossy rocks',
    category: 'Waterfall',
    title: 'Cascading Light',
    aspect: 'aspect-square',
  },
  {
    id: 'image-ocean',
    type: 'image',
    src: '/media/1784137949156_6590310118843782991_6590310118843782991_fba4c410f022300b94d9254290fa5d30.jpg',
    alt: 'Powerful ocean waves',
    category: 'Ocean',
    title: 'Tidal Rhythms',
    colSpan: 'md:col-span-2 lg:col-span-3',
    aspect: 'aspect-[21/9]',
  },
  {
    id: 'image-rock',
    type: 'image',
    src: '/media/1784137947426_6590310118843782991_6590310118843782991_00efedf474fa619bae022e6fc784042d.jpg',
    alt: 'Detailed rock face on a mountain',
    category: 'Detail',
    title: 'Rock Face',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-high',
    type: 'image',
    src: '/media/1784137947669_6590310118843782991_6590310118843782991_252e90f1fdc086c7c8f045827744bbdc.jpg',
    alt: 'Summit view from high altitude',
    category: 'Summit',
    title: 'High Point',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-path',
    type: 'image',
    src: '/media/1784137947745_6590310118843782991_6590310118843782991_d07cd0eceaad5e28dc4cadaeb9ec2888.jpg',
    alt: 'Forest path disappearing into trees',
    category: 'Path',
    title: 'Into the Woods',
    aspect: 'aspect-[3/4]',
  },
];

export const vistaTabMeta: Record<
  VistaTab,
  { eyebrow: string; heading: string; description: string }
> = {
  main: {
    eyebrow: 'Gallery',
    heading: 'A collection of moments',
    description:
      'Browse our curated selection of photographs and cinematic clips from around the world.',
  },
  video: {
    eyebrow: 'Cinema',
    heading: 'Moving images',
    description:
      'A curated collection of cinematic moments captured in motion.',
  },
  image: {
    eyebrow: 'Photography',
    heading: 'Still frames',
    description:
      'A gallery of frozen moments, each one a story waiting to be told.',
  },
};
