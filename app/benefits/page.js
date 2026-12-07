import { EntryBand, Icon, PageHead, PageNext, SectionHead, Zebra } from '../components/Parts';
import { BENEFIT_TILES, EVENTS, EVENT_PHOTOS, PERKS, REUSE, SUMISAPO, SYSTEMS } from '../lib/content';

export const metadata = { title: '制度・福利厚生' };

function Tiles({ items }) {
  return (
    <ul className="tiles">
      {items.map((t) => (
        <li key={t.name}>
          <img src={t.img} alt="" loading="lazy" />
          <h3>
            <Icon name={t.icon} size={40} />
            {t.name}
          </h3>
        </li>
      ))}
    </ul>
  );
}

export default function Benefits() {
  return (
    <>
      <PageHead en="BENEFITS" title="制度・福利厚生" lead="学ぶことと、暮らすことの両方を支えます。" img="/img/family.jpg" />

      <section className="sec sec-gray">
        <SectionHead en="SYSTEM" title="社内の制度" lead="チームで動き、先輩に相談しながら、職種を変えることにも挑戦できます。" />
        <Tiles items={SYSTEMS} />
      </section>

      <section className="sec">
        <SectionHead en="BENEFITS" title="福利厚生" />
        <Tiles items={BENEFIT_TILES} />
        <h3 className="sub-title">そのほかの待遇</h3>
        <ul className="big-list big-list-sm">
          {PERKS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="sec sec-gray">
        <SectionHead en="SUMISAPO" title="上京支援制度「すみサポ」" lead={SUMISAPO.lead} />
        <div className="ws ws-4">
          {SUMISAPO.merits.map((m, i) => (
            <article key={m.title}>
              <Icon name={m.icon} size={84} />
              <p className="ws-no">MERIT {i + 1}</p>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
            </article>
          ))}
        </div>
      </section>

      <Zebra />

      <section className="sec sec-ink two-col">
        <div>
          <SectionHead en="BRAND" title="人気ブランド品を、特別価格で。" invert />
          <p>コーチ、バーバリー、ポーター、グッチ、プラダなどの人気ブランド品を、特別価格で購入できる制度があります。</p>
          <p className="line-list">{REUSE.items.join('／')}</p>
        </div>
        <div>
          <SectionHead en="EVENTS" title="社内イベント" invert />
          <p className="line-list">{EVENTS.join('／')}</p>
          <p>参加は任意です。</p>
        </div>
        <ul className="event-photos">
          {EVENT_PHOTOS.map((src) => (
            <li key={src}>
              <img src={src} alt="社内イベントの様子" loading="lazy" />
            </li>
          ))}
        </ul>
      </section>

      <PageNext current="/benefits/" />
      <EntryBand />
    </>
  );
}
