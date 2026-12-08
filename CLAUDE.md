# シートエフ 採用サイト（ctof-recruit）

株式会社シートエフ（CtoF）の採用専用サイト。コーポレートサイト（ctof.co.jp）は別で運用を続ける。
HP（コンヴェイス採用サイト）と同じ考え方・ページ構成。2026-11-06 新規作成。

GitHub: https://github.com/hkazushi/seat-F （**Public**）

## 技術構成

- Next.js（App Router）+ **JavaScript**（`jsconfig.json`）。HP と同じ構成
- GSAP + ScrollTrigger（動きは `app/components/Motion.js` に集約。layout で読み込む）
- **静的エクスポート**（`output: 'export'` / `trailingSlash: true`）
- フォームは `public/entry.php`（`mb_send_mail`）。PHP が動くサーバーが前提

### ディレクトリ

| パス | 役割 |
|---|---|
| `app/lib/content.js` | サイトの文言・募集条件。**文言の修正はまずここ** |
| `app/components/` | Header / Footer / Motion / 共通パーツ（Parts.js） |
| `app/globals.css` | 全スタイル（1ファイル） |
| `public/img`, `public/video` | コーポレートサイト素材をモノクロ加工したもの |
| `notes/content-sources.md` | 文言の出典、資料間の食い違い、掲載前の確認事項 |

### ページ

`/` `/philosophy` `/features` `/data` `/work` `/work-style` `/benefits` `/members`（+ `k-s` `t-h` `a-m`）`/recruit` `/entry` `/entry/thanks`

---

## 変更後の検証（必須）

```bash
npm run build    # 静的エクスポート（out/ が生成される）
```

TypeScript も lint も無いので、検証はビルドと実表示。**`out/` を配信して実際の表示を確認する**
（`comvace-work/.claude/launch.json` の `ctof-recruit-static` → http://localhost:4310）。

- 375 / 768 / 1440px で確認する。`document.documentElement.scrollWidth` が画面幅を超えないこと
- `entry.php` はローカルでは動かない（PHP 未導入 / `http.server` は POST 不可）。送信確認は公開先サーバーで行う

---

## デプロイ

**確認用（Vercel）**: https://seat-f.vercel.app 。`hkazushi/seat-F` の `main` にプッシュすると自動でデプロイされる。Vercel 上のビルドは `next.config.mjs` が自動で `NEXT_PUBLIC_REVIEW=1` にするので、フォーム送信が止まり noindex になる（PHP が動かないため）。`entry.php` は `.vercelignore` で除外している。

**本番（レンタルサーバー想定・未実施）**: 環境変数なしの `npm run build` で生成される `out/` の中身を、公開ディレクトリにアップロードする。

- **ドメイン直下かサブドメインに置く**（例: `recruit.example.jp`）。画像やリンクは `/img/...` の絶対パスなので、サブディレクトリに置くと壊れる
- `entry.php` の送信元は `noreply@アクセスされたドメイン`。レンタルサーバーによっては実在するアドレスでないと届かないので、公開後に実送信で確認する

---

## デザインの決まりごと

**大枠（構成・レイアウト・フォント・横スクロール・文言）は先方の了承済み。変えない。** 依頼は「今の形のまま、指摘された箇所にさりげなくポップさを足す」こと。

2026-11-20 に何度も差し戻された。同じ失敗をしないための決まり:

- **依頼されていない箇所は変えない。文言も変えない**。資料が届いても、既存の文章を書き換えず「追加」する（横スクロールの STEP 文言や「選ばれる理由」を書き換えて差し戻された）
- **作り替えない**。丸ゴシック化・全面カード化・ヒーローの組み替えは「やりすぎ」。参照用にローカルブランチ `draft/pop-redesign-overdone` がある
- **方向が曖昧なときは、同じ箇所で2〜3案の見本画像を作って選んでもらう**（`notes/preview/` に出力して送る）。言葉だけで進めると外す
- 色: 白 + グレー（`--gray`）+ アクセントの青（`--accent`）+ 差し色の黄（`--sun`、小さく使う）。**淡い青の面は「ダサい」で不採用**。黒ベタの大きな面も使わない
- フォントは Zen Kaku Gothic New / Anton / Dela Gothic One のまま（吹き出しの中だけ RocknRoll One）
- 写真はコーポレートサイト（ctof.co.jp）の素材をカラーで使う。社員の写真は後日届く
- ファーストビューは全画面の映像に大きな「未経験、上等。」。映像は横断歩道（カラー）。トップ用の社員動画は後日届く。支給済みのインタビュー動画は社員紹介用で、トップには使わない
- アイコンは **Claude Design で作成**（https://claude.ai/artifact/KFAk4fRTCoUvKVSgHPgYvJ ）し、`app/components/Icons.js` に取り込んでいる。黒・青・黄・白の4色、角のある面だけの絵。**添える言葉の意味と絵を合わせる**（「仲介手数料0円」に家の絵、のような流用をしない）。色は CSS 変数 `--ik / --ia / --iy / --iw`。青い面（`.stages`）の上では青と白の変数を入れ替えてなじませる（白い四角の板に載せる案は「馴染んでない」で不採用）。不採用になったもの: 線画（安っぽい）、手描き風の揺らぎ（AIっぽい）、丸背景つきの多色の絵（ダサい）、標識の板つき図記号（文字と合わない・いまいち）
- **本文の折り返し**: 見出し・リスト・PCの本文は文節で折り返す（`word-break: auto-phrase`）。ただし**スマホ（760px以下）の `p` は通常の折り返し**にして右端まで流す（2026-12-08、先方から「右側の空白が気になる」と指摘。文節折り返しだと行末が大きく空く）
- トップの「良いことばかり書く求人は〜」は、1100px以上で 縦書き｜写真｜文章 の3列（2026-12-08、真ん中の空白を指摘されたため）
- `/data/` の数値タイルにはアイコンを付ける（`DATA[].icon`）。`pie` だけ Claude Design を通さず `Icons.js` に直接足している
- 見出しは英字ラベルの前に短い罫線。手描きの波線は不採用
- **吹き出しは漫画風にする**（2026-11-20 に先方から参考画像が届いた）。よくある質問は、質問を太い黒縁＋ずらした色の影の吹き出しに。「求める人物像」（`/work` の WANTED、`.fit-bubbles`）はギザギザ・角・楕円の吹き出し。色は黒・白・青・黄だけで、網点や多色は使わない。以前不採用になったのは、淡い色のやわらかい吹き出し。吹き出しの中の文字だけ RocknRoll One（`--font-pop`）。出るときは GSAP で弾ませ（`scale`）、出たあとの揺れ・ホバーは CSS の `translate` / `scale` / `rotate` 個別プロパティで動かす（`transform` は GSAP と衝突するので使わない）
- 背景の演出は、**形のない淡い光のにじみ**だけ（`app/components/Backdrop.js` の `.glow`。青2つ・黄1つの大きなぼかしが、ゆっくり漂い、スクロールとカーソルに少し遅れてついてくる。この動きは了承済み）。不採用: 参考サイト風の色の粒（似すぎ）、斜めの縞（ダサい）、画面端の破線が伸びる演出（やりすぎ）、シャボン玉（薄くしても印象が強すぎる）。**輪郭のある物を背景に飛ばすと差し戻される**
- 動きは `app/components/Motion.js`、ホバーは `globals.css` の「ホバーの反応」ブロック。**GSAP が transform を動かす要素に CSS の `transition: transform` を掛けない**。ホバーは `translate` で動かす
- `globals.css` は末尾に追記を重ねている。後ろのブロックが優先

---

## 過去に実際に踏んだ罠（再発防止）

- **トップからのリンクが全部「This page couldn't load」になる（2026-11-06）**: GSAP の `pin: true` が作る `pin-spacer` が DOM を包み、遷移時に React の `removeChild` が `NotFoundError` で落ちる。直接 URL なら開けるので気づきにくい。**`pin` は使わず CSS `sticky` で作る**。検証は必ずトップから各ページへ**クリックで**遷移して行う
- **ページ全体が横にはみ出す（2026-11-06）**: `.field input { width: 100% }` が、絶対配置で隠したラジオにも効いて幅が 562px に広がった。隠す input は `.field .radios input` の詳細度で `width: 1px` を指定する
- **ヒーローや写真が空白のまま残る（2026-11-06）**: フレームが極端に少ないと、GSAP 既定の `lagSmoothing` が経過時間を切り詰めて開始アニメが終わらない（Browser pane 非表示時に 12 秒以上真っ黒）。`gsap.ticker.lagSmoothing(0)` で実時間どおりに終わらせる。これを外さない
- **Next.js の脆弱性（2026-11-06）**: 16.2.1 と 16.2.12 は `npm audit` で critical。16.4.5 で 0 件。Vercel に上げる前に `npm audit --omit=dev` を確認する
- **表示確認は `tools/cdp-probe.mjs` で行う（2026-11-20）**: Browser pane が非表示だと rAF が止まり、スクロールで出す要素が「隠れたまま」に見える。ヘッドレス Chrome の `--virtual-time-budget` や iframe 経由の撮影でも同じ誤判定が出る（実際は正常）。`CDP_PROFILE=<作業用フォルダ> node tools/cdp-probe.mjs <URL> <幅> <高さ> '<評価するJS>' [スクショ保存先]` は実時間で動かすので正しく測れる。幅375を渡せばスマホ表示も撮れる。スクロールは少しずつ進めてから判定する
- **`/work/#debut` のような #付きリンクで「This page couldn't load」になる（2026-11-20）**: ScrollTrigger に `once: true` を付けると、ページ途中から開いたとき（すでに通過済み）にトリガーが生成中に自分を消し、次のトリガーの `refresh` が `Cannot read properties of undefined (reading 'end')` で落ちてページごと消える。上から順にスクロールする確認では出ない。**`once: true` は使わない**（既定の `toggleActions` が play のみなので、付けなくても1回しか再生されない）。確認は `/work/#debut` `/recruit/#faq` を直接開いて行う
- **ローカルの確認で古い JS が使われる（2026-11-20）**: `out/` を `python http.server` で配信すると、チャンクのファイル名が同じまま中身だけ変わることがあり、同じ `CDP_PROFILE` を使い回すと Chrome が古い JS をキャッシュから読む。直したのに直っていないように見えた。**JS を変えたあとの確認は、新しい `CDP_PROFILE` フォルダで行う**。ページの例外は `CDP_LOG=1` を付けると表示される
- **ページの下のほうで背景の光が消える（2026-11-20）**: 光の位置に `scrollY × 係数` をそのまま足したため、長いページの下部（scrollY 5000px 付近）で光が 1000px 以上ずれて画面の外へ出ていた。ページ上部でしか確認しておらず気づかなかった。`Backdrop.js` でスクロール量を `sin` の波に直し、どこでも画面内で揺れるだけにした。**固定背景をスクロール連動させるときは、ページ最下部でも確認する**
- **求人原文を curl で取れない（2026-11-06）**: 女の転職type は curl だと 403。要約ツールも本文を落とす。ブラウザで開いて `document.body.innerText` を読む

---

## 秘密情報

`.env*` はコミットしない。API キーをコードやドキュメントに直書きしない。Public リポジトリなので特に注意。
