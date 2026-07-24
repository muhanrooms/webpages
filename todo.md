# TODO — Seoul Bites & Sights

작업 목록. 페이지 · 컴포넌트 단위로 쪼갬. 완료된 건 체크, 남은 건 미체크.
(전체 배경은 `PRD.md` 참고 — 원본 PRD + v1 범위조정 부록 1·2)

---

## 페이지 (app/[locale]/...)

### `/` (홈) — `app/[locale]/page.tsx`
- [x] 히어로(타이틀 + 한 줄 소개)
- [x] 지역 카드 그리드 (`AreaCard` × 4)
- [x] 로케일 검증 → 잘못된 locale 404

### `/areas/[area]` (지역 피드) — `app/[locale]/areas/[area]/page.tsx`
- [x] 지역 소개(이름 + 설명)
- [x] 맛집+명소 통합 피드 (`SpotCard` 그리드)
- [x] 타입 필터 칩 (`?type=food|attraction`, `SpotTypeFilter`)
- [x] 잘못된 지역/locale → 404
- [x] `generateMetadata` (title/description/hreflang/OG)

### `/spots/[slug]` (스팟 상세) — `app/[locale]/spots/[slug]/page.tsx`
- [x] 헤더(제목 + 타입·지역 태그)
- [x] 본문 excerpt
- [x] 정보 박스 (`SpotInfoBox`: 영업시간/가격/예약/영어메뉴/asOf/구글맵 링크)
- [x] 지역으로 돌아가기 링크
- [x] `generateMetadata` (title/description/hreflang/OG)
- [x] JSON-LD (`Restaurant`/`TouristAttraction`)
- [ ] **본문 내용 보강** — "추천 이유", "주문 팁", "찾아가는 법(지하철역 기준)", "주의사항" (PRD 4번 섹션) — 지금은 excerpt 한 줄뿐, 실제 콘텐츠 조사 필요해서 보류 중

### 제외된 페이지 (구현 안 함, PRD 부록 1·2 결정사항)
- [ ] ~~`/guides`~~ — 제외
- [ ] ~~`/about`~~ — 제외
- [ ] ~~`/styleguide`~~ — 제외
- [ ] ~~뉴스레터 구독 폼~~ — 제외
- [ ] ~~제휴 예약 링크~~ — 제외

---

## 컴포넌트 (components/)

- [x] `Header` + `Header.module.css` — 데스크톱 상단 헤더, 640px 이하에서 숨김
- [x] `LocaleSwitcher` — 언어 전환, `lib/i18n.ts` 공용 로직 사용
- [x] `BottomTabBar` + `.module.css` — 모바일 하단 탭바 (Home + 언어 시트), 640px 이하에서만 표시
- [x] `AreaCard` + `.module.css`
- [x] `SpotCard` + `.module.css`
- [x] `SpotTypeFilter` — 필터 칩, `flexWrap` 처리 완료
- [x] `SpotInfoBox` + `.module.css` — `englishMenu` 미확인(undefined) 시 "Unconfirmed" 표시로 수정 (이전엔 무조건 "No"로 잘못 표시되던 버그)
- [x] **사진/이미지** — `Spot.images` 필드 추가, `SpotCard`/스팟 상세 페이지에 `next/image`로 렌더링. **정책 변경(2026-07-25)**: 애초엔 링크만 걸기로 했으나, 사용자가 저작권 리스크를 인지하고 캐치테이블 사진을 직접 다운로드해 호스팅하는 쪽으로 재결정 (`public/images/spots/`)

---

## 데이터/유틸 (lib/)

- [x] `content.ts` — `Area`/`Spot` 타입, 지역 4개, 스팟 12개(플레이스홀더 텍스트)
- [x] `format.ts` — `formatPrice`
- [x] `i18n.ts` — 로케일 라벨/경로 치환
- [x] `seo.ts` — `SITE_URL`, hreflang alternates, OG locale map
- [x] `structured-data.ts` — JSON-LD 빌더
- [x] **지역당 음식 10개 + 명소 10개, 총 80개 스팟으로 확장 완료 (2026-07-25)** — "지역별로 10개"가 총합이 아니라 음식/명소 각각 10개씩이라는 정정된 요구사항 반영. 모든 콘텐츠(음식+명소)에 사진 포함이 새 정책.
  - 사진 출처: 캐치테이블(음식점 자체 등록 갤러리 사진) + 서울시 공식 관광정보(korean.visitseoul.net og:image) + 미쉐린가이드 공식 사진 — 손님이 찍은 리뷰/구글맵 사진은 사용 안 함
  - 기존에 사진 없던 명소 17곳 전부에 공식 사진 추가 완료 (남산팔각정 포함, 마지막 1곳도 서울관광공사 자료로 해결)
  - 실제로는 "placeholder" 텍스트로 남아있던 가짜 음식점 3곳(명동 스트리트푸드, 북촌 한옥카페, 남산 돈까스) 발견 → 전부 실존 업체(명동 길거리음식 공식 소개, 블루보틀 삼청한옥점, 101번지 남산돈까스 본점)로 교체
  - 지역별 최종 구성:
    - 명동: 음식 10(하이디라오/딘타이펑/명동숙희 등 신규) + 명소 10(숭례문·남대문시장·환구단·서울시청 하늘광장 등 신규)
    - 종로: 음식 10(도마 인사동/꽃밥에피다/토속촌삼계탕/광화문국밥/이문설렁탕 신규) + 명소 10(창덕궁·종묘·경희궁·쌈지길·운현궁 신규)
    - 북촌: 음식 10(익선잡방/삼청동 룻/로마네꽁띠/다락정 신규) + 명소 10(국립현대미술관/국립민속박물관/고희동가옥/서울교육박물관 신규)
    - 남산: 음식 10(SAM SAM SAM/Neighbours/FWV용산/호롱불 신규) + 명소 10(남산골한옥마을/안중근의사기념관/리움미술관/국립극장 신규)
  - `hours`/`englishMenu`는 출처에 명시 안 된 경우 정직하게 "unverified/varies"로 표시 — 지어내지 않음

---

## SEO / NFR

- [x] hreflang (`en`/`ja`/`zh`/`x-default`) + canonical
- [x] `app/sitemap.ts` (141페이지 기준: 3언어 × (홈1+지역4+스팟40))
- [x] `app/robots.ts`
- [x] JSON-LD (`Restaurant`/`TouristAttraction`, `hasMap`, 사진 있으면 `image` 포함)
- [x] OG title/description + 사진 있는 스팟은 OG 이미지도 포함
- [ ] favicon / `app/icon.png` / manifest — 아직 없음, PRD 필수항목은 아니지만 있으면 좋음
- [ ] Lighthouse 90+ 실측 — 사진 없는 지금은 사실상 통과할 것으로 예상되나 아직 측정 안 함

---

## 남은 결정 / 확인 필요 (PRD §8 + 이번 라운드)

- [ ] 사이트/브랜드명, 로고 확정
- [ ] 실제 스팟 리스트 & 사진 소스 (구글맵/네이버 링크만 쓰기로 했으니, 최소한 스팟별 정확한 `googleMapsUrl`은 필요)
- [ ] `SITE_URL` 실제 도메인 확정 (`lib/seo.ts`, 지금은 `.example.com` 플레이스홀더)
- [ ] 중국어 간체/번체 범위
- [ ] (보류 상태 유지 확인) 뉴스레터 서비스 계정, 제휴 프로그램 가입 여부 — 계속 제외할지 다음 라운드에 재논의할지
