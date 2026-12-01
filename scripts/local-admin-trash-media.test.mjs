import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  beginContentBatch,
  pruneOrphanImages,
  pruneOrphanVideos,
  removeWork,
  restoreWork,
  rollbackContentBatch,
  saveImage,
  saveVideo,
  validateWorkContent,
} from './local-admin/storage.mjs';

function setupFixture() {
  const root = mkdtempSync(path.join(os.tmpdir(), 'portfolio-trash-media-'));
  const content = path.join(root, 'src/data/content');
  mkdirSync(path.join(content, 'works/product'), { recursive: true });
  mkdirSync(path.join(root, 'public/images/works/product'), { recursive: true });
  mkdirSync(path.join(root, 'public/videos/works/product'), { recursive: true });
  writeFileSync(path.join(content, 'categories.json'), JSON.stringify([{ slug: 'product', title: 'Product', kind: 'grid', order: 0 }]));
  writeFileSync(path.join(content, 'site.json'), JSON.stringify({ siteTitle: 'Test', homeCovers: [], rotationSeconds: 5 }));
  writeFileSync(path.join(content, 'about.json'), JSON.stringify({ name: 'A', romanizedName: 'A', facts: [], biographyJa: [], biographyZh: [] }));
  writeFileSync(path.join(content, 'contact.json'), JSON.stringify({ instagram: 'a', email: 'a@b.c', wechat: 'a' }));
  return root;
}

test('removeWork quarantines exclusive media and preserves shared media in public', () => {
  const root = setupFixture();
  try {
    writeFileSync(path.join(root, 'public/images/works/product/shared.webp'), 'shared');
    writeFileSync(path.join(root, 'public/images/works/product/solo.webp'), 'solo');
    writeFileSync(path.join(root, 'public/videos/works/product/solo.mp4'), 'video');
    writeFileSync(path.join(root, 'src/data/content/works/product/keep.json'), JSON.stringify({
      slug: 'keep', category: 'product', title: 'Keep', type: 'Object', order: 0, template: 'articleReading',
      image: 'images/works/product/shared.webp', sections: [],
    }));
    writeFileSync(path.join(root, 'src/data/content/works/product/drop.json'), JSON.stringify({
      slug: 'drop', category: 'product', title: 'Drop', type: 'Object', order: 1, template: 'articleReading',
      image: 'images/works/product/shared.webp',
      sections: [
        { kind: 'imageWithCaption', image: { src: 'images/works/product/solo.webp' } },
        { kind: 'localVideo', src: 'videos/works/product/solo.mp4' },
      ],
    }));

    const { id } = removeWork(root, 'product', 'drop');
    assert.ok(id);
    assert.equal(existsSync(path.join(root, 'public/images/works/product/shared.webp')), true);
    assert.equal(existsSync(path.join(root, 'public/images/works/product/solo.webp')), false);
    assert.equal(existsSync(path.join(root, 'public/videos/works/product/solo.mp4')), false);
    assert.equal(existsSync(path.join(root, '.local-admin/trash-media/images/works/product/solo.webp')), true);
    assert.equal(existsSync(path.join(root, '.local-admin/trash-media/videos/works/product/solo.mp4')), true);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('restoreWork moves quarantined media back to public and passes validation', () => {
  const root = setupFixture();
  try {
    writeFileSync(path.join(root, 'public/images/works/product/solo.webp'), 'solo');
    writeFileSync(path.join(root, 'public/videos/works/product/solo.mp4'), 'video');
    const workData = {
      slug: 'drop', category: 'product', title: 'Drop', type: 'Object', order: 0, template: 'articleReading',
      image: 'images/works/product/solo.webp',
      sections: [{ kind: 'localVideo', src: 'videos/works/product/solo.mp4' }],
    };
    writeFileSync(path.join(root, 'src/data/content/works/product/drop.json'), JSON.stringify(workData));

    const { id } = removeWork(root, 'product', 'drop');
    const restored = restoreWork(root, id);
    assert.equal(restored.slug, 'drop');
    assert.equal(existsSync(path.join(root, 'public/images/works/product/solo.webp')), true);
    assert.equal(existsSync(path.join(root, 'public/videos/works/product/solo.mp4')), true);
    assert.equal(existsSync(path.join(root, '.local-admin/trash-media/images/works/product/solo.webp')), false);
    assert.equal(existsSync(path.join(root, '.local-admin/trash-media/videos/works/product/solo.mp4')), false);
    validateWorkContent(root, 'product', 'drop', restored);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('saveImage and saveVideo avoid filenames reserved by quarantined trash media', () => {
  const root = setupFixture();
  try {
    writeFileSync(path.join(root, 'public/images/works/product/photo.webp'), 'old-img');
    writeFileSync(path.join(root, 'public/videos/works/product/clip.mp4'), 'old-vid');
    writeFileSync(path.join(root, 'src/data/content/works/product/drop.json'), JSON.stringify({
      slug: 'drop', category: 'product', title: 'Drop', type: 'Object', order: 0, template: 'articleReading',
      image: 'images/works/product/photo.webp',
      sections: [{ kind: 'localVideo', src: 'videos/works/product/clip.mp4' }],
    }));
    removeWork(root, 'product', 'drop');

    const imgPath = saveImage(root, {
      group: 'works/product',
      filename: 'photo.webp',
      mimeType: 'image/webp',
      data: Buffer.from('new-img').toString('base64'),
    });
    const vidPath = saveVideo(root, {
      category: 'product',
      filename: 'clip.mp4',
      mimeType: 'video/mp4',
      buffer: Buffer.from('new-vid'),
    });
    assert.equal(imgPath, 'images/works/product/photo-2.webp');
    assert.equal(vidPath, 'videos/works/product/clip-2.mp4');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('pruneOrphanImages and pruneOrphanVideos quarantine legacy trash-only files and batch rollback preserves quarantine', () => {
  const root = setupFixture();
  try {
    writeFileSync(path.join(root, 'public/images/works/product/legacy.webp'), 'legacy-img');
    writeFileSync(path.join(root, 'public/videos/works/product/legacy.mp4'), 'legacy-vid');
    writeFileSync(path.join(root, 'src/data/content/works/product/drop.json'), JSON.stringify({
      slug: 'drop', category: 'product', title: 'Drop', type: 'Object', order: 0, template: 'articleReading',
      image: 'images/works/product/legacy.webp',
      sections: [{ kind: 'localVideo', src: 'videos/works/product/legacy.mp4' }],
    }));

    // Simulate legacy trash entry where media remained in public/
    const batch = beginContentBatch(root);
    const { id } = removeWork(root, 'product', 'drop');
    assert.equal(existsSync(path.join(root, 'public/images/works/product/legacy.webp')), true);

    // Rollback restores active work and leaves quarantine clean
    assert.equal(rollbackContentBatch(root, batch.id), true);
    assert.equal(existsSync(path.join(root, 'src/data/content/works/product/drop.json')), true);

    // Now test prune quarantines legacy trash-only media
    removeWork(root, 'product', 'drop');
    // Put copies back into public/ to simulate pre-isolation legacy state
    mkdirSync(path.join(root, 'public/images/works/product'), { recursive: true });
    mkdirSync(path.join(root, 'public/videos/works/product'), { recursive: true });
    writeFileSync(path.join(root, 'public/images/works/product/legacy.webp'), 'legacy-img');
    writeFileSync(path.join(root, 'public/videos/works/product/legacy.mp4'), 'legacy-vid');
    pruneOrphanImages(root);
    pruneOrphanVideos(root);
    assert.equal(existsSync(path.join(root, 'public/images/works/product/legacy.webp')), false);
    assert.equal(existsSync(path.join(root, 'public/videos/works/product/legacy.mp4')), false);
    assert.equal(existsSync(path.join(root, '.local-admin/trash-media/images/works/product/legacy.webp')), true);
    assert.equal(existsSync(path.join(root, '.local-admin/trash-media/videos/works/product/legacy.mp4')), true);
    assert.ok(id);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
