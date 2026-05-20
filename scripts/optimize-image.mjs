import sharp from 'sharp';
import fs from 'fs';

const inputPath = './src/pages/files/FOTO.jpg';
const outputPath = './public/files/FOTO.jpg';

async function optimizeImage() {
  try {
    const metadata = await sharp(inputPath).metadata();
    console.log('Original:', metadata.width, 'x', metadata.height, '| Format:', metadata.format);

    await sharp(inputPath)
      .resize(400, 400, {
        fit: 'cover',
        position: 'center'
      })
      .jpeg({ quality: 80, progressive: true })
      .toFile(outputPath);

    const newMeta = await sharp(outputPath).metadata();
    const originalSize = fs.statSync(inputPath).size;
    const newSize = fs.statSync(outputPath).size;
    
    console.log('Optimized:', newMeta.width, 'x', newMeta.height);
    console.log('Original size:', (originalSize / 1024).toFixed(1), 'KB');
    console.log('New size:', (newSize.toFixed(1) / 1024).toFixed(1), 'KB');
    console.log('Reduction:', Math.round((1 - newSize / originalSize) * 100), '%');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

optimizeImage();