# 퀵업 QUICK UP 랜딩 — Astro

`quickup_web_v6/index.html`을 Astro 프로젝트로 옮기고 SEO · AEO · GEO 최적화를 적용한 버전입니다.

## 실행

```bash
npm install
npm run dev       # http://localhost:4321 개발 서버
npm run build     # dist/ 에 정적 사이트 생성 → 아무 정적 호스팅에 업로드
npm run preview   # 빌드 결과 미리보기
npm run og        # OG 이미지·파비콘·앱 아이콘 다시 만들기 (public/)
```

## 배포 전 꼭 바꿀 것 — `src/config/site.ts`

| 항목 | 설명 |
| --- | --- |
| `url` | 실제 도메인. canonical, OG, sitemap, robots, llms.txt 에 모두 쓰입니다 |
| `contact.*` | 이메일·전화·카카오톡·상담 폼 URL. `consultUrl`을 넣으면 "무료 컨설팅 신청하기" 버튼이 그 주소로 연결됩니다 |
| `business.*` | 상호·대표·사업자등록번호·주소 → 푸터와 Organization 스키마에 자동 반영 |
| `sameAs` | 블로그·인스타그램·유튜브 등 공식 채널 URL |
| `verification.*` | 구글 서치콘솔 / 네이버 서치어드바이저 / 빙 소유 확인 코드 |
| `FAQ` | 기존 페이지 문구만 근거로 쓴 초안입니다. 실제 운영 정책에 맞게 다듬어 주세요 |

비어 있는 값은 화면과 구조화 데이터에서 자동으로 빠집니다.

## 적용된 최적화

**SEO**
- title / description / keywords / canonical / hreflang / robots (네이버 Yeti 포함)
- `sitemap-index.xml` 자동 생성, `robots.txt` 에 사이트맵 경로
- 제목 구조 정리: h1 1개, 섹션별 h2. 목업 화면 안의 h4~h6 는 일반 요소로 변경
- 이미지 WebP 자동 변환 + 반응형 srcset (히어로 1MB → 24~55KB), 히어로 이미지 우선 로드
- 목업 영역 aspect-ratio 고정으로 레이아웃 흔들림(CLS) 방지
- 본문 바로가기, 장식 이미지 alt="", 차트·목업에 대체 텍스트

**OG / 소셜 공유**
- Open Graph · Twitter 카드, 1200×630 `og-image.png`
- favicon(svg/ico), apple-touch-icon, 웹 매니페스트

**AEO (답변 엔진 최적화)**
- 화면에 보이는 FAQ 섹션 + `FAQPage` 구조화 데이터
- JSON-LD `@graph`: Organization, WebSite, WebPage(speakable), Service(+서비스 7종 OfferCatalog), FAQPage

**GEO (생성형 AI 검색 최적화)**
- `/llms.txt` (llmstxt.org 형식 요약), `/llms-full.txt` (페이지 전체 본문 마크다운)
- `robots.txt` 에서 GPTBot, ClaudeBot, PerplexityBot, Google-Extended 등 AI 크롤러 명시적 허용
- 모든 메타·스키마·llms.txt 가 `site.ts` 한 곳에서 생성되어 내용이 항상 일치

## 구조

```
src/
  config/site.ts          사이트 정보 · 서비스 · FAQ (여기만 고치면 됨)
  lib/schema.ts           JSON-LD
  lib/llms.ts             llms.txt / llms-full.txt 내용
  components/SEO.astro    메타 · OG 태그
  components/sections/    섹션별 컴포넌트
  pages/index.astro       메인 페이지
  pages/robots.txt.ts     robots.txt
  pages/llms*.txt.ts      llms.txt 엔드포인트
  styles/global.css       기존 스타일 + FAQ/푸터
  assets/img/             원본 이미지 (빌드 시 WebP 변환)
public/                   og-image, 아이콘, 매니페스트
scripts/make-og.mjs       OG·아이콘 생성기
```

## 배포 (GitHub Pages)

`main` 브랜치에 push 하면 `.github/workflows/deploy.yml` 이 자동으로 빌드·배포합니다.

- **도메인 연결 전**: 저장소 변수 `PAGES_BASE=/quickup_astro` 로 임시 주소
  `https://rntka202-code.github.io/quickup_astro/` 에 배포됩니다. 이 빌드는 검색엔진 색인 차단(noindex) 상태입니다.
- **quickup.co.kr 연결**: 가비아 DNS 에 아래 레코드를 넣은 뒤,
  저장소 Settings → Pages → Custom domain 에 `quickup.co.kr` 입력, `PAGES_BASE` 변수 삭제 후 Actions 에서 재배포.

| 타입 | 호스트 | 값 |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `rntka202-code.github.io.` |

## 배포 후 할 일
1. 구글 서치콘솔 · 네이버 서치어드바이저에 사이트 등록 → `sitemap-index.xml` 제출
2. [리치 결과 테스트](https://search.google.com/test/rich-results)로 FAQ·조직 스키마 확인
3. 카카오톡 공유 미리보기는 [카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에서 캐시 초기화
