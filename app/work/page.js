import { EntryBand, Go, Icon, PageHead, PageNext, Photo, SectionHead, Zebra } from '../components/Parts';
import { CAREERS, DEBUTS, FITS, FOLLOW, MARKETER_PROJECTS, MARKETER_STEPS, PROJECTS, SCHOOL, SCHOOL_STEPS, STAGES, VIDEO_COURSE } from '../lib/content';

export const metadata = { title: '仕事と研修' };

const PHASE_ICONS = ['player', 'shapes', 'images', 'camera'];

export default function Work() {
  return (
    <>
      <PageHead en="WORK" title="仕事と研修" lead="働きながら、自分のペースで。ゼロから仕事にするまでの道のりです。" img="/img/learn.jpg" />

      <nav className="subnav" aria-label="ページ内">
        <a href="#creator">動画編集・Webデザイナー</a>
        <a href="#marketer">Webデザイナー・マーケター</a>
        <a href="#school">研修カリキュラム</a>
        <a href="#debut">デビュー実績</a>
        <a href="#career">キャリア</a>
      </nav>

      <section className="sec" id="creator">
        <SectionHead en="JOB 01" title="動画編集・Webデザイナーの研修" lead="働きながら自分のペースで学べる、約1年の研修です。" />
        {STAGES.map((s) => (
          <article key={s.no} className="step">
            <p className="stage-no">{s.no}</p>
            <div>
              <h3>
                <Icon name={s.icon} size={60} />
                {s.title}
              </h3>
              <p>{s.body}</p>
              {s.tools && (
                <ul>
                  {s.tools.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="sec-flush">
        <div className="sec-pad">
          <SectionHead en="PROJECTS" title="お任せするプロジェクト例" />
        </div>
        <ol className="pj-list">
          {PROJECTS.map((p, i) => (
            <li key={p.title}>
              <span className="pj-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="pj-title">{p.title}</span>
              <img src={p.img} alt="" loading="lazy" />
            </li>
          ))}
        </ol>
      </section>

      <Zebra />

      <section className="sec sec-ink" id="marketer">
        <SectionHead
          en="JOB 02"
          title="Webデザイナー・マーケターの研修"
          lead="子育てが落ち着いた今、私のキャリアをもう一度。最大1年のリスキリング研修で、分からないことは何度でも聞けます。"
          invert
        />
        {MARKETER_STEPS.map((s) => (
          <article key={s.no} className="step step-invert">
            <p className="stage-no">{s.no}</p>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </article>
        ))}
        <h3 className="sub-title">お任せするプロジェクト例</h3>
        <ul className="big-list big-list-sm big-list-invert">
          {MARKETER_PROJECTS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="sec" id="school">
        <SectionHead en="IT SCHOOL" title="ITスクール ロードマップ" lead={`提携企業の独自カリキュラムで、基本から応用まで学びます。全${SCHOOL.chapters}章を4ステップで、合計${SCHOOL.hours}時間。`} />
        {SCHOOL_STEPS.map((s) => (
          <article key={s.no} className="step">
            <p className="stage-no">{s.no}</p>
            <div>
              <h3>
                <Icon name={s.icon} size={60} />
                {s.title}
                <small>{s.hours}時間</small>
              </h3>
              <p>{s.body}</p>
              <p className="step-chapters">{s.chapters.join('／')}</p>
              <ul>
                {s.tools.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <p className="data-note">{SCHOOL.note}</p>
      </section>

      <section className="sec sec-gray" id="video">
        <SectionHead en="VIDEO CREATOR" title="動画クリエイターコース" lead={VIDEO_COURSE.lead} />
        {VIDEO_COURSE.phases.map((p, i) => (
          <article key={p.no} className="step">
            <p className="stage-no">{i}</p>
            <div>
              <h3>
                <Icon name={PHASE_ICONS[i]} size={60} />
                {p.title}
              </h3>
              <p>{p.body}</p>
              <p className="step-chapters">MISSION：{p.mission}</p>
            </div>
          </article>
        ))}
        <p className="data-note">{VIDEO_COURSE.note}</p>
      </section>

      <section className="sec">
        <SectionHead en="SUPPORT" title="ひとりで悩ませない、フォロー体制。" />
        <div className="ws">
          {FOLLOW.map((f) => (
            <article key={f.title}>
              <Icon name={f.icon} size={92} />
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec sec-accent" id="debut">
        <SectionHead en="DEBUT" title="研修を終えて、デビューした先輩たち。" />
        <div className="debuts">
          {DEBUTS.map((d) => (
            <article className="debut" key={d.initial}>
              <p className="debut-initial">
                {d.initial}
                <small>さん／{d.joined}</small>
              </p>
              <h3>{d.title}</h3>
              <dl className="spec spec-tight">
                <div>
                  <dt>デビューまで</dt>
                  <dd>{d.before}</dd>
                </div>
                <div>
                  <dt>習得スキル</dt>
                  <dd>{d.skills.join(' / ')}</dd>
                </div>
                <div>
                  <dt>デビュー後</dt>
                  <dd>
                    <b>{d.now}</b>
                  </dd>
                </div>
              </dl>
              <p>{d.goal}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split sec" id="career">
        <Photo src="/img/jobchange.jpg" />
        <div>
          <SectionHead en="CAREER" title="進む先は、ひとつじゃない。" />
          <p>定期面談で、やってみたい案件や目指すキャリアを聞きます。実現の方法は代表・役員も一緒に考えます。経験を積めば、フリーランスや独立も目指せます。</p>
          <ul className="big-list big-list-sm">
            {CAREERS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec-accent">
        <SectionHead en="WANTED" title="きっかけは、それで十分。" lead="「デザインを仕事にしてみたい」「動画編集に興味がある」。今のスキルより、これからの成長意欲を見ています。" />
        <ul className="fit-bubbles">
          {FITS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="mt-go">
          <Go href="/recruit/">募集要項を見る</Go>
        </div>
      </section>

      <PageNext current="/work/" />
      <EntryBand />
    </>
  );
}
