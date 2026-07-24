export type Locale = 'en' | 'ja' | 'zh';

export const locales: Locale[] = ['en', 'ja', 'zh'];

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

export type SpotType = 'food' | 'attraction';

export type Area = {
  id: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
};

export type Spot = {
  slug: string;
  type: SpotType;
  area: string;
  title: Record<Locale, string>;
  category: string;
  priceRange: number;
  googleMapsUrl: string;
  hours: string;
  reservationRequired: boolean;
  englishMenu?: boolean;
  excerpt: Record<Locale, string>;
  asOf: string;
  images?: string[];
};

export const areas: Area[] = [
  {
    id: 'myeongdong',
    name: { en: 'Myeongdong', ja: '明洞', zh: '明洞' },
    description: {
      en: 'A busy shopping and street-food district in central Seoul.',
      ja: 'ソウル中心部にある賑やかなショッピング・屋台グルメの街です。',
      zh: '首尔市中心繁华的购物与街头美食区。',
    },
  },
  {
    id: 'jongno',
    name: { en: 'Jongno', ja: '鍾路', zh: '钟路' },
    description: {
      en: 'The historic heart of Seoul, home to palaces and traditional markets.',
      ja: '王宮や伝統市場が集まる、ソウルの歴史的な中心地です。',
      zh: '首尔的历史核心区，古宫与传统市场云集。',
    },
  },
  {
    id: 'bukchon',
    name: { en: 'Bukchon', ja: '北村', zh: '北村' },
    description: {
      en: 'A hillside neighborhood of traditional hanok houses and quiet lanes.',
      ja: '伝統家屋が並ぶ、静かな坂の多い住宅地です。',
      zh: '传统韩屋林立的山坡街区，巷道安静。',
    },
  },
  {
    id: 'namsan',
    name: { en: 'Namsan', ja: '南山', zh: '南山' },
    description: {
      en: 'A central hill and park known for skyline views over Seoul.',
      ja: 'ソウルの街並みを見渡せる、中心部の山と公園です。',
      zh: '可俯瞰首尔市区天际线的中心山丘公园。',
    },
  },
];

export const spots: Spot[] = [
  {
    slug: 'myeongdong-street-food',
    type: 'food',
    area: 'myeongdong',
    category: 'street-food',
    priceRange: 2,
    googleMapsUrl: 'https://maps.google.com/?q=Myeongdong+street+food',
    hours: '11:00–22:00',
    reservationRequired: false,
    englishMenu: true,
    asOf: '2026-07',
    title: {
      en: 'Myeongdong Street Food',
      ja: '明洞ストリートフード',
      zh: '明洞街头小吃',
    },
    excerpt: {
      en: 'A lively food corridor with Korean favorites and easy walking routes.',
      ja: '韓国の定番グルメが揃う、歩きやすい食べ歩きスポットです。',
      zh: '汇聚多种韩式热门小吃，适合步行慢慢逛。',
    },
  },
  {
    slug: 'myeongdong-cathedral',
    type: 'attraction',
    area: 'myeongdong',
    category: 'landmark',
    priceRange: 1,
    googleMapsUrl: 'https://maps.google.com/?q=Myeongdong+Cathedral',
    hours: '09:00–18:00',
    reservationRequired: false,
    asOf: '2026-07',
    title: {
      en: 'Myeongdong Cathedral',
      ja: '明洞聖堂',
      zh: '明洞圣堂',
    },
    excerpt: {
      en: 'A red-brick Gothic cathedral tucked just above the shopping streets.',
      ja: 'ショッピング街のすぐ上に佇む、赤レンガのゴシック聖堂です。',
      zh: '坐落于购物街上方的红砖哥特式教堂。',
    },
  },
  {
    slug: 'myeongdong-kyochon-chicken',
    type: 'food',
    area: 'myeongdong',
    category: 'korean-fried-chicken',
    priceRange: 2,
    googleMapsUrl: 'https://maps.google.com/?q=Kyochon+Myeongdong',
    hours: '11:30–24:00',
    reservationRequired: false,
    englishMenu: true,
    asOf: '2026-07',
    title: {
      en: 'Kyochon Chicken, Myeongdong',
      ja: '教村チキン 明洞店',
      zh: '校村炸鸡 明洞店',
    },
    excerpt: {
      en: 'A reliable Korean fried chicken chain with an English-friendly menu.',
      ja: '英語メニューもある、安心して入れるフライドチキンチェーンです。',
      zh: '有英文菜单的连锁炸鸡店，选择稳妥。',
    },
  },
  {
    slug: 'gwangjang-market',
    type: 'food',
    area: 'jongno',
    category: 'street-food',
    priceRange: 2,
    googleMapsUrl: 'https://maps.google.com/?q=Gwangjang+Market',
    hours: '09:00–21:00',
    reservationRequired: false,
    englishMenu: true,
    asOf: '2026-07',
    title: {
      en: 'Gwangjang Market',
      ja: '広蔵市場',
      zh: '广藏市场',
    },
    excerpt: {
      en: 'A classic market for bindaetteok, mayak gimbap, and local atmosphere.',
      ja: 'ビンデトックやマヤッキンパプなど、韓国市場の定番が楽しめます。',
      zh: '适合尝试煎饼、迷你紫菜包饭等经典韩式街市美食。',
    },
  },
  {
    slug: 'gyeongbokgung-palace',
    type: 'attraction',
    area: 'jongno',
    category: 'palace',
    priceRange: 1,
    googleMapsUrl: 'https://maps.google.com/?q=Gyeongbokgung+Palace',
    hours: '09:00–18:00',
    reservationRequired: false,
    asOf: '2026-07',
    title: {
      en: 'Gyeongbokgung Palace',
      ja: '景福宮',
      zh: '景福宫',
    },
    excerpt: {
      en: 'The largest of Seoul’s royal palaces, with a guard-changing ceremony.',
      ja: '守門将交代儀式でも知られる、ソウル最大の王宮です。',
      zh: '首尔规模最大的王宫，可观赏守门将换岗仪式。',
    },
  },
  {
    slug: 'tongin-market',
    type: 'food',
    area: 'jongno',
    category: 'street-food',
    priceRange: 1,
    googleMapsUrl: 'https://maps.google.com/?q=Tongin+Market+Seoul',
    hours: '09:00–18:00',
    reservationRequired: false,
    englishMenu: false,
    asOf: '2026-07',
    title: {
      en: 'Tongin Market',
      ja: '通仁市場',
      zh: '通仁市场',
    },
    excerpt: {
      en: 'A neighborhood market famous for its brass-coin lunchbox system.',
      ja: '真鍮コインで惣菜を選ぶ、名物弁当システムで有名な市場です。',
      zh: '以铜钱便当兑换制闻名的社区市场。',
    },
  },
  {
    slug: 'bukchon-hanok-village',
    type: 'attraction',
    area: 'bukchon',
    category: 'heritage',
    priceRange: 1,
    googleMapsUrl: 'https://maps.google.com/?q=Bukchon+Hanok+Village',
    hours: '09:00–18:00',
    reservationRequired: false,
    asOf: '2026-07',
    title: {
      en: 'Bukchon Hanok Village',
      ja: '北村韓屋村',
      zh: '北村韩屋村',
    },
    excerpt: {
      en: 'Traditional houses and lanes that feel like a living postcard of Seoul.',
      ja: '伝統的な家並みが残る、ソウルらしい景観スポットです。',
      zh: '保留传统韩屋风格的街区，适合慢慢拍照和散步。',
    },
  },
  {
    slug: 'bukchon-hanok-cafe',
    type: 'food',
    area: 'bukchon',
    category: 'cafe',
    priceRange: 2,
    googleMapsUrl: 'https://maps.google.com/?q=Bukchon+hanok+cafe',
    hours: '10:00–20:00',
    reservationRequired: false,
    englishMenu: true,
    asOf: '2026-07',
    title: {
      en: 'Hanok Tea House, Bukchon',
      ja: '北村 韓屋茶屋',
      zh: '北村韩屋茶馆',
    },
    excerpt: {
      en: 'A converted hanok serving traditional tea with rooftop village views.',
      ja: '韓屋を改装した茶屋で、屋上から村の景色を眺められます。',
      zh: '由韩屋改造的茶馆，屋顶可眺望村落景色。',
    },
  },
  {
    slug: 'seoul-museum-of-craft-art',
    type: 'attraction',
    area: 'bukchon',
    category: 'museum',
    priceRange: 1,
    googleMapsUrl: 'https://maps.google.com/?q=Seoul+Museum+of+Craft+Art',
    hours: '10:00–18:00',
    reservationRequired: false,
    asOf: '2026-07',
    title: {
      en: 'Seoul Museum of Craft Art',
      ja: 'ソウル工芸美術館',
      zh: '首尔工艺美术馆',
    },
    excerpt: {
      en: 'A small, quiet museum showcasing contemporary Korean craft.',
      ja: '現代韓国工芸を紹介する、小規模で静かな美術館です。',
      zh: '展示韩国当代工艺的小型静谧美术馆。',
    },
  },
  {
    slug: 'n-seoul-tower',
    type: 'attraction',
    area: 'namsan',
    category: 'viewpoint',
    priceRange: 2,
    googleMapsUrl: 'https://maps.google.com/?q=N+Seoul+Tower',
    hours: '10:00–23:00',
    reservationRequired: false,
    asOf: '2026-07',
    title: {
      en: 'N Seoul Tower',
      ja: 'Nソウルタワー',
      zh: 'N首尔塔',
    },
    excerpt: {
      en: 'A high-view overlook with one of the best skyline panoramas in Seoul.',
      ja: 'ソウルの街並みを一望できる代表的な展望スポットです。',
      zh: '可俯瞰首尔市区天际线的经典观景点。',
    },
  },
  {
    slug: 'namsan-park-trail',
    type: 'attraction',
    area: 'namsan',
    category: 'park',
    priceRange: 1,
    googleMapsUrl: 'https://maps.google.com/?q=Namsan+Park+trail',
    hours: '24 hours',
    reservationRequired: false,
    asOf: '2026-07',
    title: {
      en: 'Namsan Park Trail',
      ja: '南山公園 散策路',
      zh: '南山公园步道',
    },
    excerpt: {
      en: 'A shaded walking trail up the hill, popular at sunset.',
      ja: '夕暮れ時に人気の、山を登る木陰の散策路です。',
      zh: '林荫环绕的登山步道，日落时分尤为热门。',
    },
  },
  {
    slug: 'namsan-donkatsu',
    type: 'food',
    area: 'namsan',
    category: 'korean-style-cutlet',
    priceRange: 2,
    googleMapsUrl: 'https://maps.google.com/?q=Namsan+donkatsu+restaurant',
    hours: '11:00–21:00',
    reservationRequired: false,
    englishMenu: true,
    asOf: '2026-07',
    title: {
      en: 'Namsan Donkatsu House',
      ja: '南山 とんかつ屋',
      zh: '南山炸猪排店',
    },
    excerpt: {
      en: 'A cozy spot for Korean-style pork cutlet near the base of Namsan.',
      ja: '南山のふもとにある、韓国式とんかつが人気の落ち着いた店です。',
      zh: '位于南山脚下，供应韩式炸猪排的温馨小店。',
    },
  },
  {
    slug: 'taj-myeongdong-cathedral',
    type: 'food',
    area: 'myeongdong',
    category: 'indian',
    priceRange: 2,
    googleMapsUrl: 'https://maps.google.com/?q=Taj+Myeongdong+Cathedral+Seoul',
    hours: 'Closed Mondays (exact daily hours unverified)',
    reservationRequired: true,
    asOf: '2026-07',
    images: ['/images/spots/taj-myeongdong-cathedral.jpg'],
    title: {
      en: 'Taj (Myeongdong Cathedral)',
      ja: 'タージ 明洞聖堂店',
      zh: 'Taj 明洞圣堂店',
    },
    excerpt: {
      en: 'A long-running Indian restaurant with a view of Myeongdong Cathedral through the window, chosen for four consecutive years by the Blue Ribbon Survey.',
      ja: '窓越しに明洞聖堂を望むインド料理店。ブルーリボンサーベイに4年連続選出された実力派です。',
      zh: '可透过窗户眺望明洞圣堂的印度餐厅，连续四年入选蓝丝带美食指南。',
    },
  },
  {
    slug: 'mugu-ok-bukchon',
    type: 'food',
    area: 'bukchon',
    category: 'chicken-soup',
    priceRange: 2,
    googleMapsUrl: 'https://maps.google.com/?q=Mugu-ok+Bukchon+Seoul',
    hours: 'Walk-in waitlist only, no reservations (exact hours unverified)',
    reservationRequired: false,
    asOf: '2026-07',
    images: ['/images/spots/mugu-ok-bukchon.png'],
    title: {
      en: 'Mugu-ok',
      ja: 'ムグオク',
      zh: '无求屋',
    },
    excerpt: {
      en: 'A hanok chicken-soup restaurant near Gyeongbokgung known for its slow-simmered samgyetang, walk-in waitlist only.',
      ja: '景福宮近くの韓屋にある鶏料理専門店。じっくり煮込んだ参鶏湯が名物で、予約不可・現地待ちのみです。',
      zh: '位于景福宫附近韩屋中的鸡汤专门店，以慢炖参鸡汤闻名，不接受预约、需现场排队。',
    },
  },
  {
    slug: 'jinkawa-gwanghwamun',
    type: 'food',
    area: 'jongno',
    category: 'japanese',
    priceRange: 3,
    googleMapsUrl: 'https://maps.google.com/?q=Jinkawa+Gwanghwamun+Seoul',
    hours: 'Exact hours unverified',
    reservationRequired: true,
    asOf: '2026-07',
    images: ['/images/spots/jinkawa-gwanghwamun.png'],
    title: {
      en: 'Jinkawa (Gwanghwamun)',
      ja: '甚呵和 光化門店',
      zh: '甚呵和 光化门店',
    },
    excerpt: {
      en: 'A Japanese kaiseki-style restaurant near Gwanghwamun built around a 360-year-old hand-pulled noodle tradition, with private dining rooms.',
      ja: '360年の伝統を持つ手延べ麺を軸にした光化門の日本料理店。個室完備の会席スタイルです。',
      zh: '光化门附近以360年传统手工拉面为核心的日式怀石料理餐厅，设有多个包间。',
    },
  },
  {
    slug: 'n-grill-namsan-tower',
    type: 'food',
    area: 'namsan',
    category: 'french',
    priceRange: 4,
    googleMapsUrl: 'https://maps.google.com/?q=N+Grill+N+Seoul+Tower',
    hours: 'Lunch and dinner seatings, reservation required (exact times unverified)',
    reservationRequired: true,
    asOf: '2026-07',
    images: ['/images/spots/n-grill-namsan-tower.jpg'],
    title: {
      en: 'N Grill (N Seoul Tower)',
      ja: 'エヌグリル（Nソウルタワー）',
      zh: 'N Grill（N首尔塔）',
    },
    excerpt: {
      en: 'A revolving French restaurant on the top floor of N Seoul Tower with a full 360° view over the city — reservations and a deposit are required, and cars/taxis cannot drive up Namsan.',
      ja: 'Nソウルタワー最上階にある360度回転式フレンチレストラン。予約とデポジットが必須で、南山へは車・タクシーで上がれません。',
      zh: '位于N首尔塔顶层的360度旋转法式餐厅，需预约并支付订金；南山禁止私家车与出租车驶入。',
    },
  },
  {
    slug: 'doryang-seochon',
    type: 'food',
    area: 'jongno',
    category: 'chinese',
    priceRange: 3,
    googleMapsUrl: 'https://maps.google.com/?q=Doryang+Seochon+Seoul',
    hours: 'Tue–Sun, lunch 11:00–13:30 / dinner 17:00–20:30 (closed Mon)',
    reservationRequired: true,
    asOf: '2026-07',
    images: ['/images/spots/doryang-seochon.jpg'],
    title: {
      en: 'Doryang (Seochon)',
      ja: 'ドリャン（西村）',
      zh: '都粮（西村）',
    },
    excerpt: {
      en: "A hugely popular Chinese restaurant in Seochon run by chef Lim Tae-hoon of Netflix's Culinary Class Wars, known for braised pork belly and shrimp-stuffed eggplant — reservations fill up fast.",
      ja: 'Netflixの「ネイキッド・シェフ」に出演したイム・テフンシェフが手がける西村の人気中華料理店。豚の角煮とエビ詰めナスが名物で、予約はすぐ埋まります。',
      zh: '由Netflix《黑白厨师》林泰勋主厨掌勺的西村人气中餐厅，招牌菜是东坡肉和虾仁酿茄子，预约常常秒满。',
    },
  },
  {
    slug: 'samcheongdong-sujebi',
    type: 'food',
    area: 'bukchon',
    category: 'sujebi',
    priceRange: 1,
    googleMapsUrl: 'https://maps.google.com/?q=삼청동수제비+서울+종로구+삼청로+101-1',
    hours: '11:00–20:00',
    reservationRequired: false,
    asOf: '2026-07',
    title: {
      en: 'Samcheongdong Sujebi',
      ja: 'サムチョンドン スジェビ',
      zh: '三清洞面疙瘩汤',
    },
    excerpt: {
      en: "A long-running Samcheong-dong restaurant known for its hand-torn dough soup (sujebi) and potato pancakes, listed on Seoul's official tourism site.",
      ja: '三清洞で長く愛される、手ちぎり麺のスジェビとジャガイモのチヂミで知られる食堂。ソウル市公式観光サイトにも掲載されています。',
      zh: '三清洞的老字号面疙瘩汤（수제비）与土豆煎饼店，被首尔市官方旅游网站收录。',
    },
  },
];

export function getSpotBySlug(slug: string) {
  return spots.find((spot) => spot.slug === slug);
}

export function getSpotsByType(type: SpotType) {
  return spots.filter((spot) => spot.type === type);
}

export function getAreaById(id: string) {
  return areas.find((area) => area.id === id);
}

export function getSpotsByArea(areaId: string) {
  return spots.filter((spot) => spot.area === areaId);
}
