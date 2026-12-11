import Link from 'next/link';
import { EntryBand, Go, PageHead, PageNext, SectionHead } from '../components/Parts';
import { COMPANY, DEBUTS, MEMBERS, MOVES_FROM, VOICES } from '../lib/content';

export const metadata = { title: '社員紹介' };

export default function Members() {
  return (
    <>
      <PageHead en="MEMBERS" title="社員紹介" lead="シートエフに、別の場所から来た人たちの話です。" img="/img/team.jpg" />

      <section className="ppl">
        <SectionHead line en="INTERVIEW" title="社員インタビュー" lead="動画で、本人の声をそのまま聞けます。" invert />
        <div className="ppl-list">
          {MEMBERS.map((p) => (
            <Link href={`/members/${p.slug}/`} key={p.slug} className="ppl-item">
              <img className="ppl-thumb" src={p.photo || p.poster} alt="" loading="lazy" />
              <p className="ppl-initial">{p.initial}</p>
              <p className="ppl-role">{p.before}</p>
              <p className="ppl-lead">{p.lead}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec">
        <SectionHead en="DEBUT" title="研修を終えて、デビューした先輩たち。" />
        <div className="debuts">
          {DEBUTS.map((d) => (
            <article className="debut" key={d.initial}>
              <p className="debut-initial">
                {d.initial}
                <small>さん／{d.joined}</small>
              </p>
              <h3>{d.title}</h3>
              <p>
                <b>{d.now}</b>
              </p>
            </article>
          ))}
        </div>
        <div className="mt-go">
          <Go href="/work/#debut">デビュー実績を詳しく見る</Go>
        </div>
      </section>

      <section className="sec sec-gray">
        <SectionHead en="VOICES" title="先輩が感じた、シートエフの魅力" />
        <ul className="voices">
          {VOICES.map((v) => (
            <li key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec sec-accent two-col">
        <div>
          <SectionHead en="BEFORE" title="みんな、最初は未経験でした。" />
          <p>過去に採用した方の前職は、{MOVES_FROM.join('、')}など。在籍している社員は全員が中途入社です。</p>
        </div>
        <div>
          <SectionHead en="INSTAGRAM" title="日々の様子は、Instagramで。" />
          <p>社員インタビューや会社の様子を発信しています。</p>
          <div className="mt-go">
            <Go href={COMPANY.instagram} external>
              @recruit_ctof を見る
            </Go>
          </div>
        </div>
      </section>

      <PageNext current="/members/" />
      <EntryBand />
    </>
  );
}
