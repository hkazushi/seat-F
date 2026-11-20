'use client';

import { useEffect, useRef } from 'react';

// 背景に、ごく淡い光をにじませる。形や輪郭は出さず、色の気配だけ。
// 時間でゆっくり漂い、スクロールとカーソルに少し遅れてついてくる。
export default function Backdrop() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    // 目標値（t*）に、現在値をなめらかに近づける。追いついたらループを止める
    let ty = window.scrollY;
    let tx = 0;
    let tm = 0;
    let sy = ty;
    let mx = 0;
    let my = 0;
    let frame = 0;

    const tick = () => {
      sy += (ty - sy) * 0.1;
      mx += (tx - mx) * 0.07;
      my += (tm - my) * 0.07;
      // スクロール量をそのまま使うと、長いページの下のほうで光が画面の外へ出てしまう。
      // 波に直して、どこまでスクロールしても画面の中で揺れるだけにする
      el.style.setProperty('--sy', (Math.sin(sy / 520) * 520).toFixed(1));
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
      const moving = Math.abs(ty - sy) > 0.5 || Math.abs(tx - mx) > 0.002 || Math.abs(tm - my) > 0.002;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      ty = window.scrollY;
      wake();
    };
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      tm = (e.clientY / window.innerHeight) * 2 - 1;
      wake();
    };
    wake();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={ref} className="glow" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}
