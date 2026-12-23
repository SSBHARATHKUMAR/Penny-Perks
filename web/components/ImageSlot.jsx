import fs from 'node:fs';
import path from 'node:path';
import { IMAGES } from '@/content/images';

/**
 * Image slot. Renders the configured image when the file exists in
 * web/public/images/, otherwise a clean neutral gradient card (no text,
 * no dashed border, no label) so the layout never breaks.
 * Server component: the file check happens at build/render time.
 */
export default function ImageSlot({ slot, className = '', imgClassName = '', rounded = 'rounded-2xl' }) {
  const spec = IMAGES[slot];
  if (!spec) return null;
  const exists = fs.existsSync(path.join(process.cwd(), 'public', spec.src.replace(/^\//, '')));
  return (
    <div className={`relative overflow-hidden ${rounded} ${className}`}>
      <div className="img-slot-fallback absolute inset-0" aria-hidden="true" />
      {exists ? (
        <img
          src={spec.src}
          alt={spec.alt}
          width={spec.width}
          height={spec.height}
          loading="lazy"
          className={`relative h-full w-full object-cover ${imgClassName}`}
        />
      ) : null}
    </div>
  );
}
