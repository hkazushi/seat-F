// サイト内の文言はここに集約する。
// 出典と、資料どうしで食い違う項目は notes/content-sources.md を参照。

export const COMPANY = {
  name: '株式会社シートエフ',
  nameEn: 'CtoF Co.,Ltd.',
  ceo: '代表取締役社長　芳賀 敬',
  founded: '2023年10月5日',
  capital: '2,000万円',
  employees: '45名',
  address: '〒105-0004 東京都港区新橋4-21-3 新橋東急ビル2F',
  access: 'JR新橋駅 烏森口から徒歩約3分',
  tel: '03-6432-0229',
  mail: 'info@ctof.co.jp',
  business: ['IT事業', '人材ソリューションコンサルティング', '人材派遣', '紹介予定派遣', '請負・業務委託', '有料職業紹介'],
  licenses: [
    '一般労働者派遣事業（派13-317080）',
    '有料職業紹介事業（13-ユ-316165）',
    'プライバシーマーク（17004864）',
  ],
  url: 'https://www.ctof.co.jp/',
  companyUrl: 'https://www.ctof.co.jp/company/',
  serviceUrl: 'https://www.ctof.co.jp/service/',
  contactUrl: 'https://www.ctof.co.jp/contact/',
  privacy: 'https://www.ctof.co.jp/privacy/',
  instagram: 'https://www.instagram.com/recruit_ctof/',
};

export const NAV = [
  {
    label: '私たちについて',
    en: 'ABOUT',
    href: '/philosophy/',
    children: [
      { label: '企業理念', href: '/philosophy/' },
      { label: '特徴・強み', href: '/features/' },
      { label: 'データで見る当社', href: '/data/' },
    ],
  },
  { label: '仕事と研修', en: 'WORK', href: '/work/' },
  { label: '働く環境', en: 'WORK STYLE', href: '/work-style/' },
  { label: '制度・福利厚生', en: 'BENEFITS', href: '/benefits/' },
  { label: '社員紹介', en: 'MEMBERS', href: '/members/' },
  { label: '採用情報', en: 'RECRUIT', href: '/recruit/' },
];

// 代表的な数字。女性比率・残業・有給は type 掲載の 2026年7月時点
export const NUMBERS = {
  inexperienced: { value: '90', unit: '%以上', label: '未経験で入社した人の割合' },
  list: [
    { value: '128', unit: '日', label: '年間休日' },
    { value: '0〜5', unit: '時間／月', label: '平均残業時間' },
    { value: '90', unit: '%', label: '有給取得率' },
  ],
};

export const DATA = [
  { value: '90', unit: '%以上', label: '未経験で入社した人の割合', icon: 'rocket', note: '異業種からの転職がほとんどです。', tone: 'yellow' },
  { value: '100', unit: '%', label: '中途入社の割合', icon: 'swap', note: '全員が別の会社や仕事を経験してから来ています。', tone: 'paper' },
  { value: '45', unit: '名', label: '従業員数', icon: 'team', note: '2023年設立のスタートアップです。', tone: 'cyan' },
  { value: '28', unit: '歳程度', label: '平均年齢', icon: 'person', note: '', tone: 'paper' },
  { value: '60', unit: '%', label: '女性社員の割合', icon: 'pie', note: '男女比は4：6。', tone: 'pink' },
  { value: '128', unit: '日', label: '年間休日', icon: 'calendar', note: '完全週休2日制（土日）、祝日、GW、夏季、年末年始。', tone: 'paper' },
  { value: '5', unit: '時間／月', label: '平均残業時間', icon: 'sunset', note: '全国平均13時間。基本は定時退社です。', tone: 'yellow' },
  { value: '90', unit: '%', label: '有給取得率', icon: 'suitcase', note: '全国平均72%。', tone: 'paper' },
  { value: '1', unit: '年', label: '研修の期間（約）', icon: 'pen', note: '働きながら、自分のペースで学びます。', tone: 'cyan' },
];

export const MOVES_FROM = ['事務', 'アパレル', '化粧品販売', '営業', 'スポーツ業界', '携帯販売', '教師'];

export const CLIENT_FIELDS = [
  'デジタルアートクリエイティブ',
  '人材サービス',
  '通信インフラ',
  'SIer',
  '総合電機',
  'インターネットサービス',
  '音楽',
  'ゲーム',
  'カメラ',
  'Eコマース',
  '生命保険',
  'デザインソフトウェア',
  '自動車',
];

export const FEATURES = [
  {
    title: '未経験から学べる、約1年の研修',
    body: '働きながら、自分のペースで学びます。PCの基礎から始めて、最後は自分の作品をつくるところまで。研修中は講師に何でも聞けます。',
    tags: ['約1年間', '働きながら学ぶ', '講師のフィードバック'],
  },
  {
    title: '「やりたい」を代表・役員と一緒に考える',
    body: '定期面談で、やってみたい案件や目指すキャリアを聞きます。どうすれば実現できるかを、代表と役員も一緒に考えます。',
    tags: ['定期面談', 'ジョブチェンジ制度'],
  },
  {
    title: '年齢に関係なく、任せる',
    body: 'マネジメントは年齢で決めません。入社1年でマネージャーに昇格した社員もいます。スタートアップなので、未経験からでも上のポストを狙えます。',
    tags: ['入社1年でマネージャーの実例', '役職手当'],
  },
  {
    title: 'スキルがつくほど、働き方を選べる',
    body: 'フルリモートや時短は、最初から誰でも選べるわけではありません。スキルを身につけた先で、選択肢が増えていきます。',
    tags: ['リモート', '時短', 'フレックス'],
  },
  {
    title: 'フリーランスや独立も、応援する',
    body: '経験を積んだあとの独立も歓迎です。フリーランス支援も用意しています。',
    tags: ['フリーランス支援', '副業可（要相談）'],
  },
];

// 入社後の研修（動画編集・Webデザイナー）。トップの横スクロールと仕事ページで使う
export const STAGES = [
  {
    no: '01',
    icon: 'laptop',
    title: 'Web／動画編集の基礎',
    body: 'PCの基礎とツールの操作から。目指す職種ごとに触るソフトが変わります。',
    tools: ['Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'Java', 'HTML', 'CSS'],
  },
  {
    no: '02',
    icon: 'pen',
    title: '見るだけじゃない。つくる研修',
    body: 'Webサイトや動画を、ひたすら模写します。なぜ同じように作れないのかを考えて、講師のフィードバックで直して、引き出しを増やします。',
  },
  {
    no: '03',
    icon: 'film',
    title: '自分だけの作品づくり',
    body: 'ゼロから自分の作品に挑戦。完成したものがポートフォリオになります。「これがつくれます」と言えるようになるまで。',
  },
  {
    no: '04',
    icon: 'rocket',
    title: 'プロジェクトデビュー',
    body: 'Webサイト制作、プロモーション動画、スマホゲームのCGアニメーション編集、Webマーケティング、生成AI。極めたい領域で現場に出ます。',
  },
];

// ITスクール（エンジニア育成カリキュラム）。出典: 株式会社シートエフ_HP素材.pdf
export const SCHOOL = { hours: '380', chapters: '12', note: '研修期間の目安は380時間（完全未経験の場合）。期間の短縮もできます。' };

export const SCHOOL_STEPS = [
  {
    no: '01',
    title: 'フロントエンド基礎',
    hours: '50',
    icon: 'browser',
    body: 'ユーザーが直接触れる画面の部分を学びます。エンジニアの仕事の全体像を知るところからスタート。',
    chapters: ['エンジニアの仕事を知る', 'フロントエンド基礎'],
    tools: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    no: '02',
    title: 'バックエンド基礎',
    hours: '150',
    icon: 'server',
    body: 'データの保存や処理、認証など、Webサービスの「裏側の仕組み」を学びます。',
    chapters: ['プログラム基礎', 'データベース基礎', 'プログラム中級', 'プログラム上級'],
    tools: ['PHP', 'SQL', 'OOP'],
  },
  {
    no: '03',
    title: '統合実践',
    hours: '100',
    icon: 'puzzle',
    body: 'ここまで学んだことをもとに、実践形式で学びます。画面と裏側をつないで動かします。',
    chapters: ['バックエンド実践', 'フロント／バック連携', 'インフラ・ネットワーク'],
    tools: ['API', 'Git', 'Linux'],
  },
  {
    no: '04',
    title: '現場力',
    hours: '80',
    icon: 'fieldteam',
    body: 'IT現場に出るために必要な力を、最後に身につけます。チームで開発する流れも経験します。',
    chapters: ['総合演習', 'チーム開発', '運用・品質・心構え'],
    tools: ['演習', '協働', '運用'],
  },
];

// 動画クリエイターコース。出典: 同上
export const VIDEO_COURSE = {
  period: '9か月・500時間',
  note: '研修期間の目安は9か月・500時間（完全未経験の場合）。',
  lead: 'After Effectsの基本操作から、立体的な空間演出までを段階的に習得します。表現力と効率を高め、実案件を想定したトライアルでプロの現場へ。',
  phases: [
    { no: 'PHASE 0', title: '導入・基本操作', body: '解説動画を通じて、After Effectsの画面と基本的な操作感をつかみます。', mission: 'サッカーボールのアニメーション制作' },
    { no: 'PHASE 1', title: '図形を動かす', body: 'キーフレームの考え方を理解し、図形や線を意図したとおりに動かす基礎を学びます。', mission: '図形アニメーション動画 1本制作' },
    { no: 'PHASE 2', title: '素材の活用', body: '写真や動画データの取り込み方、配置、スライドショーとしての構成と編集を習得します。', mission: 'スライドショー形式の動画 2本制作' },
    { no: 'PHASE 3', title: '空間・カメラ演出', body: '3Dレイヤーとカメラ機能を使い、奥行きのあるリッチな映像表現に挑戦します。', mission: '奥行き演出の課題 2本' },
  ],
};

export const FOLLOW = [
  { icon: 'chat', title: '随時、質問できる', body: 'Discordで、ITメンターの研修講師がフォローします。分からないところはいつでも質問できます。' },
  { icon: 'weekly', title: '週1回のMTG', body: '週に1回のミーティングで、進み具合や困りごとを確認します。' },
  { icon: 'worklearn', title: '働きながら学べる', body: '仕事をしながら研修を受けられます。自分のペースで進められます。' },
];

// 研修後のアサイン実績。出典: 同上
export const DEBUTS = [
  {
    initial: 'R.K',
    joined: '2024年10月入社',
    title: 'Web開発エンジニアに',
    before: 'セールス業務をしながらIT研修を受講（約1年）',
    skills: ['PHP', 'Laravel', 'Vue.js', 'SQL', 'HTML', 'CSS', 'JavaScript', 'jQuery'],
    now: '某大手TechnologyParkにて、Webエンジニアとして就業中',
    goal: '将来はフルスタックエンジニアを目指して、開発現場で活躍中。',
  },
  {
    initial: 'M.S',
    joined: '2025年3月入社',
    title: 'AI開発エンジニアに',
    before: 'コンサル業務をしながらIT研修を受講（約1年）',
    skills: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'Tailwind CSS', 'Java', 'PHP'],
    now: '某大手モバイルアプリ会社にて、AI開発エンジニアとして就業中',
    goal: '将来はAI駆動開発エンジニアを目指して、開発現場で活躍中。',
  },
];

export const MARKETER_STEPS = [
  { no: '01', title: 'まずは「私にもできる」から', body: 'WordやExcelなどのPC基礎、ビジネスマナー、Web業界の基本。仕事から離れていた方も、基礎から学び直せます。' },
  { no: '02', title: 'マーケティング研修', body: 'Web広告、Instagram・TikTok運用、ショート動画の企画、SEO。データ分析やユーザー心理、競合リサーチ、コンセプト設計まで学びます。' },
  { no: '03', title: 'もう一度キャリアへ', body: '研修のあとは実務デビュー。先輩と一緒に始めて、少しずつ仕事の幅を広げます。' },
];


export const PROJECTS = [
  { title: 'アパレル・コスメ業界のECサイト制作', img: '/img/apparel.jpg' },
  { title: 'Instagram・TikTok・YouTubeのショート動画制作と運用', img: '/img/talk.jpg' },
  { title: '企業PR・採用ブランディング動画の企画と制作', img: '/img/city.jpg' },
  { title: 'スマホアプリ・Webサービスのデザインと設計', img: '/img/hand.jpg' },
  { title: 'ゲームの企画開発とリリース支援', img: '/img/learn.jpg' },
];

export const MARKETER_PROJECTS = [
  'Web広告のマーケティング戦略と分析',
  '広告ディレクション',
  '大手広告代理店のデジタルマーケティング',
  'IT企業のSNSマーケティング',
  'イベントプロモーションのアシスタント',
  'キャンペーンWebサイト制作',
];

export const CAREERS = [
  'Webデザイナー・イラストレーター',
  'Webマーケティング',
  '生成AI',
  '動画編集',
  'ゲーム・Vtuber制作',
  '開発・インフラエンジニア',
  'SNS運用',
  '自社開発の社内SE',
  'IT事務',
];

export const FITS = [
  'WebやITに興味がある',
  'SNSが好き',
  '動画を見るのが好き',
  'ものづくりが好き',
  'これからの未来に役立つスキルがほしい',
  '新しいチャレンジを楽しめる',
  '同期と成長していきたい',
];

export const SYSTEMS = [
  { name: 'チーム制度', icon: 'team', img: '/img/team.jpg' },
  { name: 'メンター制度', icon: 'mentor', img: '/img/mentor.jpg' },
  { name: 'ジョブチェンジ制度', icon: 'swap', img: '/img/jobchange.jpg' },
  { name: '総合職チャレンジ', icon: 'flag', img: '/img/talk.jpg' },
];

// 福利厚生（コーポレートサイトの写真を使う）
export const BENEFIT_TILES = [
  { name: '資格取得制度', icon: 'certificate', img: '/img/hand.jpg' },
  { name: '役職手当制度', icon: 'medal', img: '/img/position.jpg' },
  { name: '結婚・出産祝い金制度', icon: 'celebrate', img: '/img/family.jpg' },
  { name: 'ITコーチング制度', icon: 'coaching', img: '/img/learn.jpg' },
];

export const PERKS = ['IT資格取得支援', 'ITコーチング', '役職手当', '結婚祝い金', '出産祝い金', '交通費全額支給', '昇給（年1回）', '賞与（会社の業績により）', '副業可（要相談）', '社会保険完備'];

// 上京支援制度。出典: 株式会社シートエフ_HP素材.pdf
export const SUMISAPO = {
  lead: '新居に入居するまでの、物件に関する面倒なやりとりを、コンシェルジュが仲介してサポートします。',
  merits: [
    { icon: 'headset', title: '問い合わせはコンシェルジュに', body: '不動産会社への問い合わせは不要。気になる物件を伝えるだけで、募集中かどうかを確認します。' },
    { icon: 'receipt', title: '明朗会計', body: '提携の不動産会社から見積もり。必要な初期費用だけを案内し、不要なオプションはつけません。' },
    { icon: 'zero', title: '仲介手数料は0円', body: '一部条件はありますが、仲介手数料は0円です。条件はコンシェルジュにご相談ください。' },
    { icon: 'plug', title: 'ライフラインもサポート', body: '電気・ガス・水道・ネット・引っ越しの契約も、専任のコンシェルジュがサポートします。' },
  ],
};

// リユース品購入制度。出典: 【株式会社シートエフ様】リユース品購入福利厚生制度.pdf
export const REUSE = {
  lead: 'ハイブランド・ミドルブランドのリユース品を、特別価格で購入できる福利厚生です。',
  items: ['バッグ', '財布', 'アクセサリー', '腕時計', 'アパレル'],
};


export const EVENTS = ['BBQ', '歓迎会', '忘年会', '社内サークル'];
// 社内イベントの写真（先方支給、2026-12-07）。人が多く写っているものを選んだ
export const EVENT_PHOTOS = ['/img/event-1.jpg', '/img/event-2.jpg', '/img/event-3.jpg', '/img/event-4.jpg'];

export const WORK_STYLES = [
  { icon: 'home', title: 'リモートワーク', body: '実施中です。研修中は出社が必要ですが、研修後はプロジェクトによってフルリモートも可能です。' },
  { icon: 'clock', title: '時短・フレックス', body: '仕事内容によってはフレックス勤務も可能。経験によっては時短勤務も相談できます。時短で採用した実績もあります。' },
  { icon: 'sunset', title: '残業は、ほぼ定時', body: '平均残業は月0〜5時間。1日の残業も多くて30分ほどです。' },
  { icon: 'suitcase', title: '長めの休みも取れる', body: 'プロジェクトの切れ目には、1週間ほどの長期休暇も取れます。' },
  { icon: 'pin', title: '転勤なし', body: '勤務地は希望を考慮して決めます。直行直帰も可能で、UIターンも歓迎です。' },
  { icon: 'family', title: '子育てとの両立', body: '案件によっては17時退勤や週休3日もあります。ブランクのある方も歓迎です。' },
];

export const AREAS = [
  {
    name: '東京',
    list: '表参道、新宿、六本木、浜松町、品川、渋谷、立川、市ヶ谷、汐留、上野、赤坂、新木場、八王子、東陽町、秋葉原、中野、吉祥寺、池袋、赤羽、蒲田、高田馬場、自由が丘、西日暮里、大岡山、仙川、高円寺、阿佐ヶ谷、笹塚、金町、千歳烏山、武蔵小山、町田、荻窪、経堂、大森、明大前、巣鴨、大山、小岩、東中野、東十条、成増、目白、都立大学、新小岩、千歳船橋',
  },
  { name: '神奈川', list: '横浜、みなとみらい、小田原、相模大野、茅ヶ崎、綱島' },
  { name: '埼玉', list: '浦和、大宮、三郷、北戸田、熊谷、所沢、蕨' },
  { name: '千葉', list: '船橋' },
];

export const VOICES = [
  { title: '人事の対応が早い', body: '日程調整や前日のリマインドが丁寧で、安心して面接に臨めた。' },
  { title: '面接で、ちゃんと見てくれた', body: '深いところまで質問してくれて、自分を見てもらえた気がした。' },
  { title: 'キャリアを一緒に考えてくれる', body: '右も左も分からない中で、興味を持った進路へ導いてくれた。' },
  { title: '自分のペースで身についた', body: '研修中は講師に連絡しやすく、何でも聞けた。' },
  { title: '経営の目線が持てる', body: 'スタートアップだから、未経験からでも上のポストに挑戦できる。' },
];

export const JOBS = [
  {
    id: 'creator',
    no: 'JOB 01',
    title: '動画編集・Webデザイナー',
    catch: '未経験からクリエイターへ',
    body: '研修で基礎から学び、Webサイト制作や動画制作のプロジェクトに入ります。',
    img: '/img/hand.jpg',
    training: '働きながら学べる約1年の研修',
    wants: [
      '未経験からWebデザイン・動画編集を本気で学びたい',
      '異業界からWeb業界に挑戦したい',
      '素直に、明るく取り組める',
      '若くして役職をつけていきたい',
      '向上心が高く、勉強熱心',
    ],
  },
  {
    id: 'marketer',
    no: 'JOB 02',
    title: 'Webデザイナー・マーケター',
    catch: '未経験・ブランクのあるママも歓迎',
    body: '最大1年のリスキリング研修で学び直し、Web広告やSNSマーケティングの仕事に入ります。',
    img: '/img/learn.jpg',
    training: '最大1年のリスキリング研修',
    wants: [
      '久しぶりの仕事復帰で、基礎から学び直したい',
      'PCスキルに自信はないが、挑戦したい',
      'Webマーケターを目指したい',
      '家庭とキャリアを、どちらも選びたい',
      '5年後、10年後の働き方を考えたい',
    ],
  },
];


export const FAQ = [
  ['本当に未経験でも大丈夫ですか？', '大丈夫です。未経験で入社した人が90%以上で、PCの基礎から学べます。ただし学ぶ意欲は必要です。'],
  ['すぐにリモートで働けますか？', '研修中は出社が必要です。研修後はプロジェクトによってフルリモートも選べるようになります。'],
  ['ブランクがあっても応募できますか？', 'できます。ブランクのあるママさんも、社会人デビューの方も歓迎です。「子育てと両立できるか」といった相談だけでも構いません。'],
  ['地方に住んでいますが応募できますか？', 'できます。面接はWebで1回です。上京する方には、物件探しをサポートする制度「すみサポ」があります。'],
  ['選考はどのくらいかかりますか？', '書類選考、代表・役員面接1回で、応募から内定まで最短1週間以内も可能です。面接日や入社日は相談できます。'],
  ['まず話だけ聞くことはできますか？', 'できます。カジュアル面談で、良いこともリアルなことも全部お話しします。'],
];

export const CONCEPT = {
  lead: '時代のニーズを汲み取りながら、社会課題の解決を目指し、未来を創る。',
  body: '2023年に生まれたスタートアップです。人材不足を解決し、適切な人が適切な場所で働ける環境をつくりたい。その想いから、人材派遣だけでなく、IT事業、有料職業紹介へと事業を広げています。',
};

export const GOALS = [
  { value: '30', unit: '億円', label: '目指している売上' },
  { value: '300', unit: '名', label: '目指している社員数' },
];

export const COMPARES = [
  { label: '平均残業時間', ours: '5', others: '13', unit: '時間' },
  { label: '有給取得率', ours: '90', others: '72', unit: '%' },
];

export const HOURS = [
  { time: '10:00〜19:00', note: '休憩1時間' },
  { time: '9:00〜18:00', note: '休憩1時間' },
  { time: '9:00〜17:00', note: '休憩1時間' },
];

export const HOLIDAYS = ['完全週休2日制（土日）', '祝日', '年末年始', 'GW', '夏季', '有給', '産前・産後', '育児', '介護', '慶弔'];



export const BUSINESSES = [
  { title: 'エンジニアアウトソーシング', body: 'お客様のニーズに合わせて、エンジニアのリソースを提供します。若手のエンジニアが多く在籍しています。', img: '/img/service-it.jpg' },
  { title: 'セールスプロモーション', body: '販売イベントの企画・運営、販売代理店への人材育成コンサルティング、販売チームの運営サポートを行います。', img: '/img/service-sales.jpg' },
  { title: '人材ソリューション', body: '人材派遣、紹介予定派遣、有料職業紹介、業務委託。企業が望む雇用形態に合わせて提案します。', img: '/img/talk.jpg' },
  { title: 'IT事業', body: '企業のDX化を支える事業です。これからさらに広げていきます。', img: '/img/city.jpg' },
];

export const PAGE_ORDER = [
  { href: '/philosophy/', label: '企業理念', en: 'PHILOSOPHY' },
  { href: '/features/', label: '特徴・強み', en: 'FEATURES' },
  { href: '/data/', label: 'データで見る当社', en: 'DATA' },
  { href: '/work/', label: '仕事と研修', en: 'WORK' },
  { href: '/work-style/', label: '働く環境', en: 'WORK STYLE' },
  { href: '/benefits/', label: '制度・福利厚生', en: 'BENEFITS' },
  { href: '/members/', label: '社員紹介', en: 'MEMBERS' },
  { href: '/recruit/', label: '採用情報', en: 'RECRUIT' },
];

// 文言は元のまま（上京支援の「シェアハウス」の語だけ外した）。icon は募集要項のイラスト用
export const REQUIREMENTS = [
  { label: '応募資格', icon: 'person', lines: ['経験ゼロでOK。ただし、学ぶ意欲は必要です。', '学歴不問／職種未経験歓迎／第二新卒歓迎／社会人デビューOK／職務経歴不問', 'Excel、PowerPoint、Wordの基本操作ができる方は尚歓迎'] },
  { label: '雇用形態', icon: 'handshake', lines: ['正社員', '試用期間6か月は契約社員での雇用（その他の待遇に変動なし）'] },
  { label: '給与', icon: 'yen', lines: ['月給30万円〜80万円＋インセンティブ＋諸手当', '経験・スキルを考慮して決定します。成果に応じたインセンティブあり。残業代は別途支給。', '試用期間中（6か月）は月給23万円〜25万円。その後は実力により変動します。'] },
  { label: '勤務地', icon: 'map', lines: ['一都三県を中心とした全国エリア（希望を考慮して決定）', '本社：東京都港区新橋4-21-3 新橋東急ビル2F', '転勤なし。リモートワークの可否はプロジェクトにより変動します。'] },
  { label: '勤務時間', icon: 'hours', lines: ['10:00〜19:00 または 9:00〜17:00／18:00（休憩1時間）', 'プロジェクトにより変動。平均残業時間は月0〜5時間。', '仕事内容によりフレックス勤務可。経験により時短勤務も相談できます。'] },
  { label: '休日・休暇', icon: 'calendar', lines: ['年間休日128日', '完全週休2日制（土日）、祝日、年末年始、GW、夏季、有給、産前・産後、育児、介護、慶弔', 'プロジェクト先により変動する場合があります。'] },
  { label: '待遇・福利厚生', icon: 'gift', lines: ['社会保険完備（雇用・労災・健康・厚生年金）', '交通費全額支給／昇給年1回／賞与（会社の業績により）／役職手当／副業可（要相談）', '上京支援／結婚祝い金／出産祝い金／ITコーチング／IT資格取得支援'] },
];

export const FLOW = [
  { no: '1', icon: 'document', title: 'Web応募', body: '応募書類で書類選考を行います。' },
  { no: '2', icon: 'interview', title: '代表・役員面接', body: 'Webで1回。面接日は相談できます。' },
  { no: '3', icon: 'party', title: '内定', body: '応募から最短1週間以内も可能です。入社日も相談できます。' },
];

// 社員紹介。発言は支給の社員インタビュー動画から（表記はイニシャル）
export const MEMBERS = [
  {
    slug: 'k-s',
    initial: 'K.S',
    before: '前職：接客業',
    lead: 'ITの経験ゼロで、すごく不安でした。',
    video: '/video/member-ks.mp4',
    poster: '/img/member-ks.jpg', photo: '/img/member-ks-photo.jpg',
    qa: [
      ['就職・転職のきっかけは？', '接客業をずっとやっていたんですけど、IT業界で手に職をつけたいと思って、転職を決めました。'],
      ['社内の雰囲気は？', '飲み会とかでもワイワイしているんですけど、しっかりとやることはやる会社だと思います。'],
      ['今後入社される方にひとこと', '私もITの経験がなくて、すごく不安だったんですけど、何の知識もない人でも入れる会社なので、安心して、気兼ねなく入ってもらえたらと思います。'],
    ],
  },
  {
    slug: 't-h',
    initial: 'T.H',
    before: '前職：IT業界',
    lead: '研修を受けながら、現場で働ける力をつけています。',
    video: '/video/member-th.mp4',
    poster: '/img/member-th.jpg', photo: '/img/member-th-photo.jpg',
    qa: [
      ['就職・転職のきっかけは？', '前職はIT業界で働いていたんですけれども、なかなか自分がやりたい作業ができなくて、転職をしました。今はシートエフで研修を受けながら働いています。'],
      ['今後の目標は？', '今受けているITスクールを完了させて、現場でしっかりと働けるように、勉強を進めていきたいと思っています。'],
      ['これから入社される方にひとこと', '今後もし現場などで一緒に作業される際には、協力し合ってお仕事ができればと思いますので、その時はよろしくお願いします。'],
    ],
  },  {
    slug: 'a-m',
    initial: 'A.M',
    before: '転職で入社',
    lead: '今の自分に、限界値を決めないでください。',
    video: '/video/member-am.mp4',
    poster: '/img/member-am.jpg', photo: '/img/member-am-photo.jpg',
    qa: [
      ['就職・転職のきっかけは？', 'もともとITのお仕事をやりたくて、在宅で勉強ができるというのもいいなと思ったので、転職しようと思いました。'],
      ['今後の目標は？', '社内全体のお困りごとなどの相談場所を作りたいと考えています。'],
      ['シートエフはどんな会社？', 'いろんなことにチャレンジさせてもらえる会社だと思っています。チャレンジする際にいろいろ準備は必要だと思いますが、何をやりたいかをしっかり相談して、一緒に考えてくれる会社だと思います。'],
      ['これから入社される方にひとこと', '今の自分に限界値を決めないでください。もっとどんどん良い方向に向かうと思うので、皆さんの夢を叶えるために入社してほしいなと思っています。'],
    ],
  },
];
