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
      '/media/AnhNen.jpg',
    background:
      '/media/AnhNen.jpg',
    title: 'Phero Quý - Dũng Cảm',
    date: 'Đội 5',
  },
  image: {
    src: '/media/AnhNen.jpg',
    background: '/media/AnhNen.jpg',
    title: 'Phero Quý - Dũng Cảm', // <-- Sửa nội dung chữ "Dynamic Image Showcase" ở đây
    date: 'Đội 5', // <-- Sửa chữ "UNDERWATER ADVENTURE" ở đây
  },
};

// ── GALLERY: MAIN TAB ───────────────────────────────────────
// Mixed photos and videos shown when "Main" tab is selected.
export const vistaMainGallery: VistaGalleryItem[] = [
  {
    id: 'main-mist',
    type: 'image',
    src: '/media/NguyenPhamMinhThu.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Dự Trưởng',
    title: 'Nguyễn Phạm Minh Thư',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-alpine',
    type: 'image',
    src: '/media/NguyenDaoUyenNgoc.jpg',
    alt: 'Mountain landscape at sunrise',
    category: 'Dự trưởng', // <-- Sửa chữ "LANDSCAPE" ở đây
    title: 'Nguyễn Đào Uyên Ngọc', // <-- Sửa chữ "Alpine Morning" ở đây
    colSpan: 'md:col-span-2 lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-nguyen-ngoc-phuong-thao',
    type: 'image',
    src: '/media/NguyenNgocPhuongThao.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Nghĩa Sĩ',
    title: 'Nguyễn Ngọc Phương Thảo',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-tran-minh-man',
    type: 'image',
    src: '/media/TranMinhMan.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Nghĩa Sĩ',
    title: 'Trần Minh Mẫn',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-nguyen-manh-khang',
    type: 'image',
    src: '/media/NguyenManhKhang.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Nghĩa Sĩ',
    title: 'Nguyễn Mạnh Khang',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-nguyen-minh-bao',
    type: 'image',
    src: '/media/NguyenMinhBao.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Nghĩa Sĩ',
    title: 'Nguyễn Minh Bảo',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-nguyen-tien-phat',
    type: 'image',
    src: '/media/NguyenTienPhat.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Thiếu Nhi',
    title: 'Nguyễn Tiến Phát',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-vo-tan-dat',
    type: 'image',
    src: '/media/VoTanDat.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Thiếu Nhi',
    title: 'Võ Tấn Đạt',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-dang-hoang-phong',
    type: 'image',
    src: '/media/DangHoangPhong.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Thiếu Nhi',
    title: 'Đặng Hoàng Phong',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-luu-hoai-thuong',
    type: 'image',
    src: '/media/LuuHoaiThuong.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Thiếu Nhi',
    title: 'Lưu Hoài Thương',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-do-thuy-minh-chau',
    type: 'image',
    src: '/media/DoThuyMinhChau.jpg ',
    alt: 'Forest valley covered in morning fog',
    category: 'Thiếu Nhi',
    title: 'Đỗ Thụy Minh Châu',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-anh-chup-cung-cha',
    type: 'image',
    src: '/media/AnhChupCungCha.jpg',
    alt: 'Forest valley covered in morning fog',
    category: 'Cha Xứ tiền nhiệm',
    title: 'Ảnh chụp với cha',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'main-anh-chup-cung-cha-1',
    type: 'image',
    src: '/media/AnhChupCungCha1.jpg',
    alt: 'Forest valley covered in morning fog',
    category: 'Cha Phó',
    title: 'Ảnh chụp cùng cha',
    colSpan: 'lg:col-span-2',
    aspect: 'aspect-[16/9]',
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
    alt: 'Video hoạt động cũ 1',
    category: 'Kỷ niệm',
    title: 'Video cũ 1',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-cascade',
    type: 'video',
    src: '/media/1784137946480_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949242_6590310118843782991_6590310118843782991_d72405a67b610dbf12532c2850f4f30a.jpg',
    alt: 'Video hoạt động cũ 2',
    category: 'Kỷ niệm',
    title: 'Video cũ 2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-stream',
    type: 'video',
    src: '/media/1784137946564_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949320_6590310118843782991_6590310118843782991_2c87e17f0b38594d5a8fdf4ee72a3492.jpg',
    alt: 'Video hoạt động cũ 3',
    category: 'Kỷ niệm',
    title: 'Video cũ 3',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-bloom',
    type: 'video',
    src: '/media/1784137946673_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949398_6590310118843782991_6590310118843782991_5c240e47c27cccde8cde4fc628d01a9b.jpg',
    alt: 'Video hoạt động cũ 4',
    category: 'Kỷ niệm',
    title: 'Video cũ 4',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-city',
    type: 'video',
    src: '/media/1784137946866_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949573_6590310118843782991_6590310118843782991_c686f140a1bbe2b20742938b7c3069fe.jpg',
    alt: 'Video hoạt động cũ 5',
    category: 'Kỷ niệm',
    title: 'Video cũ 5',
    colSpan: 'md:col-span-2',
    aspect: 'aspect-[21/9]',
  },
  {
    id: 'video-clouds',
    type: 'video',
    src: '/media/1784137946953_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137949820_6590310118843782991_6590310118843782991_ad1a75a5138bb956b0eb843cd2f37ba7.jpg',
    alt: 'Video hoạt động cũ 6',
    category: 'Kỷ niệm',
    title: 'Video cũ 6',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-sunset',
    type: 'video',
    src: '/media/1784137947047_6590310118843782991_6590310118843782991.mp4',
    poster:
      '/media/1784137946770_6590310118843782991_6590310118843782991_25bc01ffeb27bb46289378561c4ba8c3.jpg',
    alt: 'Video hoạt động cũ 7',
    category: 'Kỷ niệm',
    title: 'Video cũ 7',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-them-vao-1',
    type: 'video',
    src: '/media/videoThemVao.mp4',
    poster: '/media/AnhNen.jpg',
    alt: 'Video hoạt động 1',
    category: 'Kỷ niệm',
    title: 'Video 1',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-them-vao-2',
    type: 'video',
    src: '/media/videoThemVao2.mp4',
    poster: '/media/AnhNen.jpg',
    alt: 'Video hoạt động 2',
    category: 'Kỷ niệm',
    title: 'Video 2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-them-vao-3',
    type: 'video',
    src: '/media/VideoThemVe3.mp4',
    poster: '/media/AnhNen.jpg',
    alt: 'Video hoạt động 3',
    category: 'Kỷ niệm',
    title: 'Video 3',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-them-vao-4',
    type: 'video',
    src: '/media/videothemvao4.mp4',
    poster: '/media/AnhNen.jpg',
    alt: 'Video hoạt động 4',
    category: 'Kỷ niệm',
    title: 'Video 4',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-them-vao-5',
    type: 'video',
    src: '/media/videothemvao5.mp4',
    poster: '/media/AnhNen.jpg',
    alt: 'Video hoạt động 5',
    category: 'Kỷ niệm',
    title: 'Video 5',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'video-them-vao-6',
    type: 'video',
    src: '/media/videothemvao6.mp4',
    poster: '/media/AnhNen.jpg',
    alt: 'Video hoạt động 6',
    category: 'Kỷ niệm',
    title: 'Video 6',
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
    category: 'Landscape', // <-- Sửa chữ "LANDSCAPE" ở đây
    title: 'Alpine Morning', // <-- Sửa chữ "Alpine Morning" ở đây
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
  {
    id: 'image-them-vao-3',
    type: 'image',
    src: '/media/anhthemvao3.jpg',
    alt: 'Ảnh kỷ niệm 3',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 3',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-them-vao-4',
    type: 'image',
    src: '/media/anhthemvao4.jpg',
    alt: 'Ảnh kỷ niệm 4',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 4',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-them-vao-5',
    type: 'image',
    src: '/media/anhthemvao5.jpg',
    alt: 'Ảnh kỷ niệm 5',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 5',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'image-them-vao-6',
    type: 'image',
    src: '/media/anhthemvao6.jpg',
    alt: 'Ảnh kỷ niệm 6',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 6',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-them-vao-7',
    type: 'image',
    src: '/media/anhthemvao7.jpg',
    alt: 'Ảnh kỷ niệm 7',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 7',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-them-vao-8',
    type: 'image',
    src: '/media/anhthemvao8.jpg',
    alt: 'Ảnh kỷ niệm 8',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 8',
    colSpan: 'md:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'image-them-vao-9',
    type: 'image',
    src: '/media/anhthemvao9.jpg',
    alt: 'Ảnh kỷ niệm 9',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 9',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-them-vao-10',
    type: 'image',
    src: '/media/anhthemvao10.jpg',
    alt: 'Ảnh kỷ niệm 10',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 10',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'image-them-vao-11',
    type: 'image',
    src: '/media/anhthemvao11.jpg',
    alt: 'Ảnh kỷ niệm 11',
    category: 'Kỷ niệm',
    title: 'Khoảnh khắc 11',
    aspect: 'aspect-square',
  },
];

export const vistaTabMeta: Record<
  VistaTab,
  { eyebrow: string; heading: string; description: string }
> = {
  main: {
    eyebrow: 'Đội 5',
    heading: 'Những bức ảnh của đội tôi',
    description:
      'Những bức ảnh chụp với cha và ảnh của từng thành viên',
  },
  video: {
    eyebrow: '',
    heading: 'Những thước phim về Đội',
    description:
      'Những video về các hoạt động của đội và từng thành viên trong hoạt động đó',
  },
  image: {
    eyebrow: '',
    heading: 'Những khoảnh khắc của Đội',
    description:
      'Tổng hợp ảnh của các thành viên trong các hoạt động của Đội',
  },
};
