import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

describe('Prerendered dist output smoke checks', () => {
  it('generates dist/index.html and dist/404.html with identity and JSON-LD', () => {
    const indexPath = path.join(DIST_DIR, 'index.html');
    const notFoundPath = path.join(DIST_DIR, '404.html');

    expect(fs.existsSync(indexPath)).toBe(true);
    expect(fs.existsSync(notFoundPath)).toBe(true);

    const indexHtml = fs.readFileSync(indexPath, 'utf-8');
    const notFoundHtml = fs.readFileSync(notFoundPath, 'utf-8');

    expect(indexHtml).toContain('Giridharun S');
    expect(indexHtml).toContain('B.E.');
    expect(indexHtml).toContain('application/ld+json');
    expect(indexHtml).not.toContain('8508277981');

    const jsonLdMatches = [
      ...indexHtml.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
    ];
    expect(jsonLdMatches.length).toBeGreaterThan(0);
    for (const match of jsonLdMatches) {
      expect(() => JSON.parse(match[1])).not.toThrow();
    }

    expect(notFoundHtml.length).toBeGreaterThan(0);
  });
});
