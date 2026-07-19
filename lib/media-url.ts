/**
 * Chuyển tên file local thành URL hợp lệ cho Next.js.
 *
 * ✅ ĐÚNG:  mediaUrl('video.mp4')  →  '/media/video.mp4'
 * ✅ ĐÚNG:  'https://images.unsplash.com/...'
 * ❌ SAI:   '../components/assests/video.mp4'  (làm crash app)
 *
 * File media đặt tại:  public/media/tên-file.mp4
 */
export function mediaUrl(filename: string): string {
  if (filename.startsWith('http://') || filename.startsWith('https://')) {
    return filename;
  }

  if (filename.startsWith('/')) {
    return filename;
  }

  // Strip accidental relative paths
  const clean = filename.replace(/^(\.\.\/)+/, '').replace(/^components\/assests\//, '');
  return `/media/${clean.split('/').pop() ?? clean}`;
}

export function isLocalMedia(src: string): boolean {
  return src.startsWith('/') && !src.startsWith('//');
}
