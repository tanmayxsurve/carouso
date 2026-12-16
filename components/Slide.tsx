'use client';

import type { SlideData } from '@/app/lib/types/slide';
import Image from 'next/image';

const BASE_W = 360;
const NBSP = ' ';

type SlideProps = {
  slide: SlideData;
  index: number;
  zoom?: number;
  aspectRatio?: number; // height / width
};

export function Slide({ slide: s, index: i, zoom = 1, aspectRatio = 1.25 }: SlideProps) {
  const W = BASE_W;
  const H = BASE_W * aspectRatio;

  return (
    <div style={{ width: W * zoom, height: H * zoom }} className="relative overflow-hidden rounded-[22px]">
      <div
        style={{
          width: W,
          height: H,
          transform: `scale(${zoom})`,
          transformOrigin: 'top left',
          background: s.bg,
          color: s.fg,
        }}
        className="absolute left-0 top-0"
      >
        {/* Render image elements if present */}
        {s.images?.map((img) => (
          <div
            key={img.id}
            style={{
              position: 'absolute',
              left: img.x,
              top: img.y,
              width: img.width,
              height: img.height,
              borderRadius: img.borderRadius || 0,
              overflow: 'hidden',
            }}
          >
            <Image
              src={img.url}
              alt={img.alt || ''}
              width={img.width}
              height={img.height}
              style={{
                width: '100%',
                height: '100%',
                objectFit: img.objectFit || 'cover',
              }}
              unoptimized
            />
          </div>
        ))}

        {/* Text content layer */}
        <div className="absolute left-0 top-0 flex h-full w-full flex-col justify-between p-8">
          <div className="text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: s.ac }}>
            {s.tag || NBSP}
          </div>
          <div>
            <div className={`font-black leading-[0.95] tracking-tight ${s.big ? 'text-[88px]' : 'text-[36px]'}`}>
              {s.title || NBSP}
            </div>
            <p className="mt-3 text-[13px] leading-snug opacity-80">{s.body || NBSP}</p>
            {s.cta !== undefined && (
              <span
                className="mt-4 inline-block rounded-full px-3 py-1 text-[11px] font-bold"
                style={{ background: s.ac, color: '#0b0b0f' }}
              >
                {s.cta || NBSP}
              </span>
            )}
          </div>
          <span className="absolute right-5 top-5 text-[11px] font-semibold opacity-50">
            {String(i + 1).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}
