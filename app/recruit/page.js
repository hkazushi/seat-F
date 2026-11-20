import { Go, Icon, PageHead, Photo, SectionHead, Zebra } from '../components/Parts';
import { FAQ, FLOW, JOBS, REQUIREMENTS } from '../lib/content';

export const metadata = { title: '採用情報' };

export default function Recruit() {
  return (
    <>
      <PageHead en="RECRUIT" title="採用情報" lead="好きをシゴトにしませんか？" img="/img/talk.jpg" />

      <nav className="subnav" aria-label="ページ内">
        <a href="#creator">動画編集・Webデザイナー</a>
        <a href="#marketer">Webデザイナー・マーケター</a>
        <a href="#requirements">募集要項</a>
        <a href="#flow">選考の流れ</a>
        <a href="#faq">よくある質問</a>
      </nav>

      {JOBS.map((j) => (
        <section className="split sec job" id={j.id} key={j.id}>
          <Photo src={j.img} />
          <div>
            <SectionHead en={j.no} title={j.title} lead={j.catch} />
            <p>{j.body}</p>
            <dl className="spec spec-tight">
              <div>
                <dt>研修</dt>
                <dd>{j.training}</dd>
              </div>
              <div>
                <dt>こんな方に</dt>
                <dd>
                  {j.wants.map((w) => (
                    <span key={w} className="spec-line">
                      {w}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="mt-go">
              <Go href={`/work/#${j.id}`}>仕事と研修を詳しく見る</Go>
            </div>
          </div>
        </section>
      ))}

      <section className="sec sec-gray" id="requirements">
        <SectionHead line en="REQUIREMENTS" title="募集要項" lead="2職種共通です。" />
        <div className="req">
          {REQUIREMENTS.map((r) => (
            <article key={r.label}>
              <Icon name={r.icon} size={84} />
              <div>
                <p className="req-label">{r.label}</p>
                <h3>{r.lines[0]}</h3>
                {r.lines.slice(1).map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <Zebra />

      <section className="sec sec-ink" id="flow">
        <SectionHead en="FLOW" title="選考の流れ" invert />
        <ol className="flow">
          {FLOW.map((f) => (
            <li key={f.no}>
              <span className="flow-no">{f.no}</span>
              <Icon name={f.icon} size={96} />
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ol>
        <p className="data-note">カジュアル面談も相談できます。結果は合否に関わらずご連絡します。応募の秘密は厳守します。応募書類は返却できません。</p>
        <div className="band-go mt-go">
          <Go href="/entry/" tone="accent">
            エントリーする
          </Go>
          <Go href="/entry/?type=casual" tone="white">
            カジュアル面談する
          </Go>
        </div>
      </section>

      <section className="sec" id="faq">
        <SectionHead line en="FAQ" title="よくある質問" />
        <div className="faq">
          {FAQ.map(([q, a]) => (
            <div className="faq-item" key={q}>
              <p className="faq-q">
                <b aria-hidden="true">Q</b>
                {q}
              </p>
              <p className="faq-a">
                <b aria-hidden="true">A</b>
                {a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
