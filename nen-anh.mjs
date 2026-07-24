import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const mediaDir = path.join(process.cwd(), 'public', 'media');

console.log('Bắt đầu quét thư mục public/media...');

if (!fs.existsSync(mediaDir)) {
  console.error('Không tìm thấy thư mục public/media');
  process.exit(1);
}

const files = fs.readdirSync(mediaDir);
const imageFiles = files.filter(f => f.match(/\.(jpg|jpeg|png)$/i) && !f.includes('-nho'));

if (imageFiles.length === 0) {
  console.log('Không có ảnh nào cần nén (hoặc ảnh đã được nén hết rồi).');
  process.exit(0);
}

console.log(`Tìm thấy ${imageFiles.length} ảnh. Đang tiến hành nén...`);

for (const file of imageFiles) {
  const inputPath = path.join(mediaDir, file);
  const ext = path.extname(file);
  const baseName = path.basename(file, ext);
  const outputPath = path.join(mediaDir, `${baseName}-nho${ext}`);
  
  // Bỏ qua nếu file nén đã tồn tại
  if (fs.existsSync(outputPath)) {
    console.log(`Bỏ qua: ${file} (Đã có bản nén)`);
    continue;
  }
  
  const stats = fs.statSync(inputPath);
  const sizeMB = stats.size / (1024 * 1024);
  
  // Chỉ nén nếu file > 0.5 MB để tiết kiệm thời gian
  if (sizeMB > 0.5) {
    console.log(`Đang nén: ${file} (${sizeMB.toFixed(2)} MB)...`);
    try {
      // Dùng npx sharp-cli
      const format = ext.toLowerCase() === '.png' ? 'png' : 'jpeg';
      const cmd = `npx --yes sharp-cli@latest -i "${inputPath}" -o "${outputPath}" ${format} --quality 60`;
      execSync(cmd, { stdio: 'ignore' });
      console.log(` -> Xong! Đã lưu thành ${baseName}-nho${ext}`);
    } catch (err) {
      console.error(` -> Lỗi khi nén ${file}`);
    }
  } else {
    console.log(`Bỏ qua: ${file} (File đã đủ nhẹ: ${sizeMB.toFixed(2)} MB)`);
  }
}

console.log('\n✅ HOÀN TẤT! Bạn có thể vào code đổi đuôi tên các ảnh thành -nho (ví dụ: anh-nho.jpg) để dùng.');
