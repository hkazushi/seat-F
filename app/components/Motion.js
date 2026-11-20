'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// 画面に入ったら、下から順に出す対象（同じ並びの中で少しずつ遅らせる）
const RISE = [
  '.fe-list > li',
  '.pj-list > li',
  '.ws > article',
  '.req > article',
  '.flow > li',
  '.faq-item',
  '.step',
  '.tiles > li',
  '.stat',
  '.debut',
  '.voices > li',
  '.ppl-item',
  '.job-link',
  '.biz-list > article',
  '.reason',
  '.mvv dl > div',
  '.compare > article',
  '.qa > article',
].join(',');

// 動きはここに集約する。
// JS が動かなければ全要素が最初から見えている（隠す指定は JS 側でだけ行う）。
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // フレームが遅れても実時間で終わらせる（既定の補正だと重い端末でヒーローが空白のまま残る）
    gsap.ticker.lagSmoothing(0);
    const mm = gsap.matchMedia();
    const restore = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // ヒーロー: 文字を下からせり上げ、映像は縞のように開く（トップのみ）
      if (document.querySelector('.hero')) {
        gsap.from('[data-hero-line]', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.14, delay: 0.1 });
        gsap.from('[data-hero-video]', { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power4.inOut' });
        gsap.to('[data-drift="left"]', {
          xPercent: -14,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-drift="right"]', {
          xPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      }

      // 下層ページの見出し: 英字を左から、タイトルを下から
      if (document.querySelector('.ph')) {
        gsap.from('.ph-en', { xPercent: -8, opacity: 0, duration: 0.9, ease: 'power3.out' });
        gsap.from('.ph h1, .ph-lead', { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1, delay: 0.25 });
        gsap.from('.ph-photo img', { scale: 1.12, duration: 1.4, ease: 'power3.out' });
      }

      // 写真: 横一閃で開く
      gsap.utils.toArray('[data-wipe]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0 100% 0 0)',
          duration: 0.9,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        });
      });

      // 横断歩道の縞: スクロールに合わせて流れる
      gsap.utils.toArray('[data-zebra]').forEach((el) => {
        gsap.to(el, {
          backgroundPositionX: '+=320px',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      // セクション見出し: 下からせり上げ、線はペンで引くように描く
      gsap.utils.toArray('.sh').forEach((sh) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: sh, start: 'top 86%' } });
        tl.from(sh.querySelectorAll('.sh-en, h2, .sh-lead'), { y: 26, opacity: 0, duration: 0.65, ease: 'power3.out', stagger: 0.08 });
        const path = sh.querySelector('.sh-stroke path');
        if (path) {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len });
          tl.from(path, { strokeDashoffset: len, duration: 0.7, ease: 'power2.out' }, 0.25);
        }
      });

      // 一覧やカード: 画面に入った分から順に出す
      const items = gsap.utils.toArray(RISE);
      gsap.set(items, { y: 34, opacity: 0 });
      ScrollTrigger.batch(items, {
        start: 'top 90%',
        onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', stagger: 0.08, overwrite: true, clearProps: 'transform,opacity' }),
      });

      // 吹き出し: ぽんっと弾んで出る。出たあとの揺れは CSS（.is-in）に任せる。
      // ScrollTrigger.batch を2つ重ねると、#付きのURLで途中から開いたときに refresh が落ちるので、
      // ここは IntersectionObserver で画面に入ったことを見る
      const pops = gsap.utils.toArray('.fit-bubbles > li, .faq-q');
      if (pops.length) {
        gsap.set(pops, { scale: 0.3, opacity: 0 });
        const io = new IntersectionObserver(
          (entries) => {
            const els = entries.filter((e) => e.isIntersecting).map((e) => e.target);
            if (!els.length) return;
            els.forEach((el) => io.unobserve(el));
            gsap.to(els, {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'back.out(2.4)',
              stagger: 0.11,
              overwrite: true,
              clearProps: 'transform,opacity',
              onComplete: () => els.forEach((el) => el.classList.add('is-in')),
            });
          },
          { rootMargin: '0px 0px -10% 0px' },
        );
        pops.forEach((el) => io.observe(el));
        restore.push(() => io.disconnect());
      }

      // 数字: 0 から数え上げる（先頭が整数のものだけ）
      gsap.utils.toArray('.num-figure, .num-list dd, .stat-value, .goals dd, .compare-row p, .stages-total b').forEach((el) => {
        const node = [...el.childNodes].find((n) => n.nodeType === 3 && /^\d+$/.test(n.textContent.trim()));
        if (!node) return;
        const end = Number(node.textContent.trim());
        const text = node.textContent;
        restore.push(() => {
          node.textContent = text;
        });
        const counter = { v: 0 };
        gsap.to(counter, {
          v: end,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onStart: () => {
            node.textContent = '0';
          },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.v));
          },
          onComplete: () => {
            node.textContent = text;
          },
        });
      });

      // エントリー帯: 文字が左右から寄ってくる
      gsap.utils.toArray('.band').forEach((band) => {
        gsap.from(band.querySelector('h2'), {
          xPercent: -6,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: band, start: 'top 75%' },
        });
      });
    });

    // STEP の横スクロールはデスクトップのみ。モバイルは縦積みのまま
    // pin: true は使わない。pin-spacer が DOM を包むと、ページ遷移時に React の removeChild が失敗する
    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const wrap = document.querySelector('[data-stages]');
      const track = document.querySelector('[data-stages-track]');
      if (!wrap || !track) return;
      const distance = () => track.scrollWidth - window.innerWidth;
      const setHeight = () => {
        wrap.style.height = `${distance() + window.innerHeight}px`;
      };
      setHeight();
      ScrollTrigger.addEventListener('refreshInit', setHeight);
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', setHeight);
        wrap.style.height = '';
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);

    return () => {
      mm.revert();
      restore.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
