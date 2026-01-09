const coverImage1 = '/projects/union/slike/Union_pivo_viz_01.jpg';
const coverImage2 = '/projects/terra_vinea/slike/Konzum_Terra_Vinea_viz_01.jpg';

const getThumbnailSrc = (coverImage) => {
  return coverImage.replace(/\.(jpg|jpeg|png)$/i, (match, ext) => `_thumb.${ext}`);
};

const getWebPThumbnailSrc = (coverImage) => {
  return coverImage.replace(/\.(jpg|jpeg|png)$/i, '_thumb.webp');
};

console.log('Union:');
console.log('  Original:', coverImage1);
console.log('  Thumbnail:', getThumbnailSrc(coverImage1));
console.log('  WebP:', getWebPThumbnailSrc(coverImage1));

console.log('\nTerra Vinea:');
console.log('  Original:', coverImage2);
console.log('  Thumbnail:', getThumbnailSrc(coverImage2));
console.log('  WebP:', getWebPThumbnailSrc(coverImage2));
