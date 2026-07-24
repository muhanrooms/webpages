# PRD — Seoul Guide for Foreigners (가칭)

> 외국인 여행자에게 서울의 맛집과 관광명소를 큐레이션해 추천하는 다국어 웹사이트
> 최종 수정: 2026-07-24 · 상태: 초안 (설문 일부 미확정 항목은 [가정] 표시)

---

## 1. 개요

| 항목 | 내용 |
|---|---|
| 프로젝트명 | [가정] Seoul Bites & Sights (가칭 — 브랜드명 미정, 클라이언트 확인 필요) |
| 타겟 | 서울 방문 예정/체류 중인 외국인 여행자 (영어·일본어·중국어권) |
| 지역 범위 | 서울 (확정) |
| 언어 | EN(기본) / JA / ZH (확정) — [가정] ZH는 간체 우선, 번체는 2차 |
| 핵심 가치 | "서울에 사는 친구가 알려주는" 신뢰 기반 큐레이션 (공식 사이트의 나열식 정보와 차별화) |
| 수익 모델 | [가정] 제휴 링크(Klook/Creatrip 등) + 뉴스레터 기반, 초기에는 수익화 비활성 |

## 2. 핵심 사용자 시나리오

1. 여행 준비 중인 외국인이 구글에서 "best korean bbq seoul" 검색 → 스팟 상세 페이지 유입 → 관련 스팟 탐색 → 뉴스레터 구독
2. 서울 체류 중 모바일로 접속 → 현재 지역(홍대/강남 등)별 필터 → 구글맵 링크로 바로 이동
3. 일본어/중국어 사용자가 자기 언어로 동일 콘텐츠 열람

## 3. 사이트맵

```
/                       홈
/food                   맛집 목록 (필터: 지역 × 음식종류)
/food/[slug]            맛집 상세
/attractions            명소 목록 (필터: 지역 × 유형)
/attractions/[slug]     명소 상세
/areas                  지역(동네) 가이드 목록
/areas/[slug]           지역 가이드 상세 (홍대, 강남, 북촌 등)
/guides                 [가정] 기획 가이드 (첫 3일 일정, 비건 가이드 등) — 2차
/about                  소개
/styleguide             (내부용) 컴포넌트 검증 페이지 — noindex
```
- 모든 경로는 로케일 프리픽스: `/en/...`, `/ja/...`, `/zh/...` (`/` → `/en` 리다이렉트)
- [가정] 초기 콘텐츠 규모: 맛집 10 + 명소 10 + 지역 3 (클라이언트 확인 필요)

## 4. 페이지별 섹션 & CTA

### 홈 `/`
| 섹션 | 내용 | CTA |
|---|---|---|
| Hero | 밸류 프로포지션 한 줄 + 대표 이미지 | "Explore Food" / "Explore Sights" |
| Featured Spots | 에디터 픽 4~6개 카드 | 스팟 상세로 |
| Areas | 지역별 진입 카드 3~4개 | 지역 가이드로 |
| Newsletter | [가정] 이메일 구독 폼 (핵심 전환) | Subscribe |

### 목록 페이지 `/food`, `/attractions`
- 필터 바(지역, 카테고리) + 카드 그리드 + 페이지네이션
- CTA: 카드 → 상세

### 스팟 상세 `/food/[slug]`, `/attractions/[slug]`
| 섹션 | 내용 |
|---|---|
| 헤더 | 이름(현지어 병기), 카테고리, 지역 태그 |
| 핵심 정보 박스 | 구글맵 링크(필수), 영업시간, 가격대(₩ 표기), 예약 필요 여부, 영어 메뉴 유무 |
| 본문 | 추천 이유, 주문 팁, 사진 |
| 실용 정보 | 찾아가는 법(지하철역 기준), 주의사항 |
| CTA | [가정] 제휴 예약 링크(해당 시) + 뉴스레터 + 관련 스팟 3개 |

### 지역 가이드 `/areas/[slug]`
- 지역 소개 + 해당 지역 맛집/명소 자동 목록 + 반나절 동선 제안

## 5. 콘텐츠 모델 (MDX frontmatter)

```yaml
title: { en, ja, zh }
slug: string
type: food | attraction
category: bbq | street-food | palace | museum | ...
area: hongdae | gangnam | bukchon | ...
priceRange: 1-4          # ₩~₩₩₩₩
googleMapsUrl: string    # 필수
hours: string
reservationRequired: boolean
englishMenu: boolean     # food만
images: []
affiliateUrl: string?    # [가정]
publishedAt / updatedAt
```
- [가정] 번역 방식: 파일 하나에 3개 언어 필드 vs 로케일별 파일 분리 — 빌드 계획(7번)에서 결정

## 6. 기능 요구사항

- 다국어 라우팅 + hreflang 태그 (SEO 필수)
- 목록 필터링 (클라이언트 사이드, 콘텐츠 수 적으므로)
- 뉴스레터 구독 폼 — [가정] 발송 서비스 미정, 실계정 필요하므로 연동 전 클라이언트 확인 (13번 원칙)
- 반응형 (모바일 우선 — 여행 중 사용 시나리오)
- OG 이미지, sitemap.xml, robots.txt, 구조화 데이터(Restaurant/TouristAttraction schema)

## 7. 비기능 요구사항

- Lighthouse 90+ 목표, 이미지 next/image 최적화
- 콘텐츠 사실성: 영업시간·가격은 작성 시점 기준 명시 ("as of YYYY-MM"), 실제 스팟 정보는 지어내지 않고 클라이언트/공개 자료로 확인

## 8. 미확정 → 클라이언트 확인 필요

- [ ] 사이트/브랜드명, 로고
- [ ] 초기 콘텐츠 목록(실제 스팟 리스트)과 사진 소스
- [ ] 뉴스레터 서비스 계정 (Mailchimp/Buttondown 등)
- [ ] 제휴 프로그램 가입 여부
- [ ] 중국어 간체/번체 범위

---

## 부록 — v1 구현 범위 조정 (2026-07-24)

아래는 실제 구현 착수 시점에 사용자와 합의한 v1 범위 조정 사항. 위 PRD 원본과 다른 부분은 이 부록이 우선한다.

- **탐색 구조**: 타입 우선(`/food`, `/attractions`) 대신 **지역 우선** 구조로 변경. 홈에서 지역을 고르면 `/areas/[area]`에서 해당 지역의 맛집+명소를 한 피드로 보여주고, 타입은 피드 내 필터 칩(`?type=food|attraction`)으로 축소.
- **상세 페이지 통합**: `/food/[slug]`, `/attractions/[slug]` 대신 **`/spots/[slug]`** 하나로 통합.
- **v1 제외 항목**: 뉴스레터 구독, 제휴 링크, `/guides`, `/about`, `/styleguide` — 플레이스홀더도 넣지 않음.
- **언어**: en/ja/zh 3개 모두 v1부터 지원 (PRD 원안 유지).
- **현재 구현 상태**: `/areas/[area]`, `/spots/[slug]` 라우트, 지역 4개 × 스팟 12개 샘플 데이터, 언어 전환 UI 구현 완료. 이미지, 실제 콘텐츠/사진은 미착수.

## 부록 2 — 모바일 최적화 + SEO/NFR 구현 (2026-07-24)

- **범위**: 뉴스레터/제휴링크/guides/about은 계속 제외 (부록 1과 동일).
- **사진 정책**: 구글맵/네이버 플레이스 사진을 다운로드해 우리 서버에 호스팅하지 않음. 저작권/약관 리스크 때문에 스팟 상세 페이지는 `googleMapsUrl` 링크로만 연결하고, 사진은 그 지도 링크에서 사용자가 직접 확인. OG 이미지, JSON-LD `image`, Lighthouse 이미지 최적화는 실제 사진 확보 전까지 보류.
- **모바일 내비게이션**: 하단 탭바(Home + 언어 전환 2탭)를 640px 이하에서 표시하고, 기존 상단 헤더는 같은 브레이크포인트에서 숨김(추가가 아니라 대체). 언어 탭은 3개 언어를 담는 시트(sheet)를 여닫는 방식.
- **SEO/NFR 구현 완료**: hreflang(`alternates.languages`) + canonical, `app/sitemap.ts`/`app/robots.ts`, 스팟 상세 페이지의 JSON-LD(`Restaurant`/`TouristAttraction`, `hasMap`으로 위치 표현), OG title/description(이미지 제외).
- **의도적으로 보류한 항목**: `Spot`에 실제 주소(`address`)·요일별 영업시간(`openingHours`)·사진(`image`) 필드를 추가하지 않음 — 실제 콘텐츠 조사가 필요한 작업이라 지어내지 않기로 함. `SITE_URL`은 `.example.com` 플레이스홀더이며 실제 도메인 확정 전까지 hreflang/canonical/sitemap 값이 정확하지 않음 — 런칭 전 체크리스트 항목.
