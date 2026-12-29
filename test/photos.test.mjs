import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {photos, portrait} from '../data/photos.js';

test('every listed photo exists, has the declared size and names the person', async () => {
  for (const photo of [portrait, ...photos]) {
    const {width, height} = await sharp('public' + photo.src).metadata();
    assert.deepEqual([width, height], [photo.width, photo.height], photo.src);
    assert.match(photo.alt, /Ramniwas Saharan/, photo.src);
  }
});

test('photos are listed once each', () => {
  const sources = [portrait, ...photos].map(photo => photo.src);
  assert.equal(new Set(sources).size, sources.length);
});
