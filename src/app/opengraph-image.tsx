import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

export const alt = 'Card Heist: three card games, one perfect heist. Free on iPhone and Android.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const screen = `data:image/png;base64,${await readFile(join(process.cwd(), 'public/screens/vaults.png'), 'base64')}`;
const icon = `data:image/png;base64,${await readFile(join(process.cwd(), 'public/icon-512.png'), 'base64')}`;

// Inter Black to match the site; the default font is used if Google Fonts can't be reached at build time.
async function inter(): Promise<ArrayBuffer | null> {
  'use cache';
  try {
    const css = await (await fetch('https://fonts.googleapis.com/css2?family=Inter:wght@900')).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

function Card({ rank, suit, red, rotate }: { rank: string; suit: string; red: boolean; rotate: number }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: 74,
        height: 104,
        background: '#fff',
        borderRadius: 10,
        color: red ? '#c0392b' : '#111',
        fontSize: 30,
        lineHeight: 1,
        transform: `rotate(${rotate}deg)`,
        boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
      }}
    >
      <div>{rank}</div>
      <div style={{ fontSize: 26 }}>{suit}</div>
    </div>
  );
}

export default async function Image() {
  const font = await inter();
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(ellipse at 30% 0%, #3a7d5e, #2d6a4f 45%, #163228)',
          position: 'relative',
          fontFamily: 'Inter',
          color: '#fff',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 0 0 72px', width: 780 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={icon} width={96} height={96} style={{ borderRadius: 22 }} alt="" />
            <div style={{ fontSize: 76, fontWeight: 900, color: '#f4d03f', letterSpacing: 4 }}>CARD HEIST</div>
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, marginTop: 34, lineHeight: 1.05, letterSpacing: 1 }}>
            THREE CARD GAMES.
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.05, color: '#f4d03f', letterSpacing: 1 }}>ONE PERFECT HEIST.</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 36 }}>
            <Card rank="A" suit="♠" red={false} rotate={-8} />
            <Card rank="K" suit="♥" red rotate={-2} />
            <Card rank="7" suit="♦" red rotate={5} />
          </div>
          <div style={{ fontSize: 28, color: '#d8f3dc', marginTop: 34 }}>Free on iPhone &amp; Android · No ads</div>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 90, top: 36 }}>
          <div
            style={{
              display: 'flex',
              border: '12px solid #000',
              borderRadius: 48,
              overflow: 'hidden',
              transform: 'rotate(4deg)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.45)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={screen} width={290} height={628} alt="" />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: 'Inter', data: font, weight: 900, style: 'normal' }] : undefined },
  );
}
