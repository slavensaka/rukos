'use client';

import { getImageUrl } from '@/lib/images';

export default function TestImagePage() {
  const testPath = '/projects/sljeme_maraton/slike/Sljemenski_maraton_2021_01.jpg';
  const url = getImageUrl(testPath);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Image URL Test</h1>
      <p><strong>Input path:</strong> {testPath}</p>
      <p><strong>Output URL:</strong> {url}</p>
      <p><strong>Window hostname:</strong> {typeof window !== 'undefined' ? window.location.hostname : 'SSR'}</p>
      <hr />
      <img src={url} alt="Test" style={{ maxWidth: '100%' }} />
    </div>
  );
}
