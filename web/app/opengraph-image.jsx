import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Penny Perks — Run your business. Not your billing.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#000000',
          color: '#F2F2F2',
          padding: '64px 72px',
          fontFamily: 'Arial, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute',
          right: -120,
          top: -120,
          width: 700,
          height: 700,
          borderRadius: 9999,
          background: 'radial-gradient(circle at 30% 30%, rgba(159,196,255,0.55), rgba(159,196,255,0.08) 35%, rgba(0,0,0,0) 70%)',
          display: 'flex',
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, letterSpacing: 6, textTransform: 'uppercase', color: '#AEBFD6' }}>
          <div style={{ width: 28, height: 1, background: '#FFB27A', display: 'flex' }} />
          Penny Perks
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 920 }}>
          <div style={{ fontSize: 86, lineHeight: 0.95, letterSpacing: -4, fontWeight: 500, display: 'flex', flexDirection: 'column' }}>
            <span>Run your business.</span>
            <span style={{ color: '#9A9A9A' }}>Not your billing.</span>
          </div>
          <div style={{ fontSize: 24, color: '#B8B8B8', lineHeight: 1.4, maxWidth: 760, display: 'flex' }}>
            Offline-first software for Indian restaurants and campuses.
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 18, color: '#888' }}>
          <span>pennyperks.in</span>
          <span style={{ color: '#FFB27A', letterSpacing: 3, textTransform: 'uppercase', fontSize: 14 }}>Tamil Nadu, India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
