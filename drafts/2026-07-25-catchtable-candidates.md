# 콘텐츠 초안 — CatchTable 기반 후보 4곳 (2026-07-25)

> **반영 완료 (2026-07-25)** — 이 4곳은 `lib/content.ts`의 `spots` 배열에 반영되었고, 사진도 `public/images/spots/`에 다운로드해 실제로 표시되고 있습니다. 이 파일은 그 출처/근거 기록용으로 남겨둡니다.
> 출처: CatchTable (app.catchtable.co.kr) 각 매장 상세 페이지. 사진은 캐치테이블 호스팅 사진을 다운로드해 우리 서버에 올리는 방식으로 진행했습니다 (저작권 리스크를 사용자가 인지한 상태에서 진행하기로 결정).

---

## 1. 명동 — 타지 명동성당점 (Taj, Myeongdong Cathedral branch)

**출처**: https://app.catchtable.co.kr/ct/shop/tajseoul

**확인된 사실**:
- 평점 4.4 (리뷰 142개)
- 인도 음식 전문점, 호텔 출신 셰프의 정통 인도 요리
- 명동성당이 보이는 창가 뷰 (창가석은 네이버 예약 전용, 캐치테이블은 일반석만)
- 블루리본 서베이 4년 연속 선정, 레드리본 선정, TV 프로그램 "수요미식회" 방영
- 대표 메뉴: 탄두리 치킨(13,000~25,000원), 치킨 띠까 마살라(24,000원), 빨락 빠니르(24,000원), 프로운 마살라(29,000원)
- 정기휴무: 매주 월요일
- 전화: 02-776-0677
- 영업시간: **확인 안 됨** (페이지에 명시적 시간 정보 없음 — 확인 필요)
- 영어 메뉴 여부: **확인 안 됨**

**제안 Spot 데이터** (`lib/content.ts` 형식):
```ts
{
  slug: 'taj-myeongdong-cathedral',
  type: 'food',
  area: 'myeongdong',
  category: 'indian',
  priceRange: 2,
  googleMapsUrl: 'https://maps.google.com/?q=Taj+Myeongdong+Cathedral+Seoul',
  hours: '확인 필요 (정기휴무: 매주 월요일)',
  reservationRequired: true,
  englishMenu: undefined, // 확인 필요 — 임의로 true/false 넣지 않음
  asOf: '2026-07',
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
}
```

---

## 2. 북촌 — 무구옥 (Mugu-ok)

**출처**: https://app.catchtable.co.kr/ct/shop/muguok_

**확인된 사실**:
- 평점 4.5 (리뷰 1,092개)
- 닭 요리 전문점, 경복궁 인근, 한옥 공간
- 대표 메뉴: 이북식 삼계백반 18,000원(가마솥 육수), 매운 닭찜 40,000~60,000원
- TV 프로그램 방영 이력 있음 (2025-03-07 방영분)
- 전화번호 미등록 (캐치테이블 웨이팅 시스템으로 운영, 사전 예약 불가— 현장 웨이팅)
- 주차 불가, 인근 공영주차장 이용 안내
- 영업시간: **확인 안 됨**
- 영어 메뉴 여부: **확인 안 됨**

**제안 Spot 데이터**:
```ts
{
  slug: 'mugu-ok-bukchon',
  type: 'food',
  area: 'bukchon',
  category: 'chicken-soup',
  priceRange: 2,
  googleMapsUrl: 'https://maps.google.com/?q=Mugu-ok+Bukchon+Seoul',
  hours: '확인 필요 (예약 불가, 현장 웨이팅제)',
  reservationRequired: false,
  englishMenu: undefined,
  asOf: '2026-07',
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
}
```

---

## 3. 종로/광화문 — 진가와 광화문점 (Jinkawa, Gwanghwamun branch)

**출처**: https://app.catchtable.co.kr/ct/shop/jinkawagwm

**확인된 사실**:
- 평점 4.7 (리뷰 271개)
- 일식, "360년 전통 테노베면"을 내세운 가이세키 스타일
- 대표 메뉴: 특선 사시미&스시 정식 49,000원, 코스 58,000~78,000원
- 프라이빗 룸 다수 보유, 콜키지 프리 프로모션 진행 중
- 전화: 02-720-9072
- 주차: 건물 내 2시간 무료
- 영업시간: **확인 안 됨**
- 영어 메뉴 여부: **확인 안 됨**

**제안 Spot 데이터**:
```ts
{
  slug: 'jinkawa-gwanghwamun',
  type: 'food',
  area: 'jongno',
  category: 'japanese',
  priceRange: 3,
  googleMapsUrl: 'https://maps.google.com/?q=Jinkawa+Gwanghwamun+Seoul',
  hours: '확인 필요',
  reservationRequired: true,
  englishMenu: undefined,
  asOf: '2026-07',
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
}
```

---

## 4. 남산 — 엔그릴 (n GRILL)

**출처**: https://app.catchtable.co.kr/ct/shop/ngrill

**확인된 사실**:
- 평점 4.6 (리뷰 1,490개)
- N서울타워 최상층(7층)에 위치한 360도 회전 프렌치 레스토랑 — **기존 `n-seoul-tower` 명소와 같은 건물**
- 런치 코스 130,000~150,000원, 디너 코스 190,000~220,000원, 커플 코스 450,000원
- 노키즈존 (디너는 초등학생 이상만 입장 권장)
- 예약금 있음, 예약 필수
- 남산 진입 시 케이블카/버스/도보만 가능 (일반 차량·택시 진입 불가) — 관광객에게 중요한 실용 정보
- 전화: 02-3455-9297
- 영업시간: 런치/디너 시간대 구분만 확인됨 (정확한 시:분 단위는 **확인 안 됨**)
- 영어 메뉴 여부: **확인 안 됨** (다만 안내문 일부가 영문 병기되어 있어 외국인 대응 가능성 있음 — 추정일 뿐 확정 아님)

**제안 Spot 데이터**:
```ts
{
  slug: 'n-grill-namsan-tower',
  type: 'food',
  area: 'namsan',
  category: 'french',
  priceRange: 4,
  googleMapsUrl: 'https://maps.google.com/?q=N+Grill+N+Seoul+Tower',
  hours: '확인 필요 (런치/디너 코스 시간대 구분, 예약 필수)',
  reservationRequired: true,
  englishMenu: undefined,
  asOf: '2026-07',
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
}
```

---

## 검수 시 확인해줄 것
- [ ] 4곳 다 실제 방문/영업 중인지, 이름·설명이 맞는지
- [ ] `hours` 필드 — 정확한 영업시간을 알고 있다면 알려주세요 (CatchTable 페이지에 명시돼 있지 않아서 못 채웠어요)
- [ ] `englishMenu` — 알고 있다면 true/false로 알려주세요
- [ ] `googleMapsUrl`은 검색 링크로 임시 생성했습니다 — 정확한 구글맵 링크로 교체가 필요합니다
- [ ] 반영 승인하면 `lib/content.ts`의 `spots` 배열에 추가하겠습니다
