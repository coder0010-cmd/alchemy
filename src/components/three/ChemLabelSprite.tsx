import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

/** Pure WebGL sprite text — zero DOM portals, zero React 19 removeChild unmount issues */
export function ChemLabelSprite({
  text,
  position,
  color = '#E8F0EA',
  bg = 'rgba(5,11,9,0.86)',
  borderColor = '#19362b',
  scale = 0.24,
}: {
  text: string;
  position: [number, number, number];
  color?: string;
  bg?: string | null;
  borderColor?: string | null;
  scale?: number;
}) {
  const { texture, aspect } = useMemo(() => {
    const font = '600 44px "JetBrains Mono", ui-monospace, monospace';
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    ctx.font = font;
    const m = ctx.measureText(text);
    const padX = bg ? 26 : 10;
    const padY = bg ? 16 : 8;
    const w = Math.ceil(m.width + padX * 2);
    const h = Math.ceil(48 + padY * 2);
    canvas.width = w;
    canvas.height = h;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (bg) {
      const r = h / 2;
      ctx.beginPath();
      ctx.moveTo(r, 2);
      ctx.lineTo(w - r, 2);
      ctx.arc(w - r, h / 2, r - 2, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(r, h - 2);
      ctx.arc(r, h / 2, r - 2, Math.PI / 2, (3 * Math.PI) / 2);
      ctx.closePath();
      ctx.fillStyle = bg;
      ctx.fill();
      if (borderColor) {
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }
    ctx.fillStyle = color;
    ctx.fillText(text, w / 2, h / 2 + 1);
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return { texture: tex, aspect: w / h };
  }, [text, color, bg, borderColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[scale * aspect, scale, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} depthWrite={false} />
    </sprite>
  );
}
