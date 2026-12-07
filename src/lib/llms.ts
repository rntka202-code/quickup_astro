import { SITE, SERVICES, FAQ } from '../config/site';

const contactLines = (base: string) => {
  const { contact, business } = SITE;
  const lines = [
    business.legalName && `- 상호: ${business.legalName}`,
    business.ceo && `- 대표: ${business.ceo}`,
    business.registrationNo && `- 사업자등록번호: ${business.registrationNo}`,
    business.address && `- 주소: ${business.address}`,
    contact.phone && `- 전화: ${contact.phone}`,
    contact.email && `- 이메일: ${contact.email}`,
    contact.kakao && `- 카카오톡 채널: ${contact.kakao}`,
    `- 무료 컨설팅 신청: ${contact.consultUrl || `${base}/#contact`}`,
  ];
  return lines.filter(Boolean).join('\n');
};

/** llms.txt — https://llmstxt.org 형식의 요약 */
export function buildLlmsTxt(base: string) {
  return `# ${SITE.name} (${SITE.nameEn})

> ${SITE.description}

퀵업은 쿠팡 판매자(셀러)를 위한 판매 성장 전략 설계 서비스입니다. 핵심은 "광고비에 의존하지 않는 쿠팡 상위노출"이며, 광고 표시 없이 비광고(자연 노출) 영역 최상단 노출을 목표로 상품명·키워드·카테고리·검색 경쟁력을 분석합니다. 유입(트래픽)과 리뷰, 구매 전환까지 함께 설계합니다.

## 핵심 페이지

- [퀵업 홈페이지](${base}/): 서비스 전체 소개, 자주 묻는 질문, 무료 컨설팅 신청
- [전체 본문 (llms-full.txt)](${base}/llms-full.txt): 페이지 전체 내용을 마크다운으로 정리한 문서

## 서비스

${SERVICES.map((s) => `- [${s.name}](${base}/#${s.id === 'sns' ? 'plus' : s.id}): ${s.summary}`).join('\n')}

## 자주 묻는 질문

${FAQ.map((f) => `- [${f.q}](${base}/#faq): ${f.a}`).join('\n')}

## 연락처

${contactLines(base)}

## Optional

- [사이트맵](${base}/sitemap-index.xml)
`;
}

/** llms-full.txt — 페이지 본문 전체 */
export function buildLlmsFullTxt(base: string) {
  return `# ${SITE.name} (${SITE.nameEn}) — ${SITE.slogan}

> ${SITE.description}

- 웹사이트: ${base}/
- 언어: 한국어
- 대상: 쿠팡 판매자(오픈마켓 셀러)
- 서비스 지역: 대한민국

## 한 줄 요약

광고비에 의존하지 않는 쿠팡 상위노출. 유입과 리뷰, 구매 전환까지 판매 성장을 위한 전략 설계 헬퍼 퀵:업(QUICK UP).

## 문제 정의: 상품은 좋은데, 왜 주문은 늘지 않을까요?

문제는 상품 자체가 아니라 판매 프로세스에 있습니다. 상품을 단순히 등록하는 것만으로는 충분하지 않습니다.

1. **TOP RANK** — 보여지지 않으면 판매되지 않습니다.
2. **REVIEW** — 리뷰가 없다면 구매로 이어지지 않습니다.
3. **TRAFFIC** — 트래픽 유입이 없다면 판매가 지속될 수 없습니다.

## 1. 상위노출 — 고객이 검색하는 그 순간, 더 잘 발견되도록

상품명과 키워드, 카테고리, 검색 경쟁력을 분석해 비광고 영역에서 최상단 노출 개선을 지원합니다.

## 2. Different — 광고라는 선입견 없이, 구매까지

구매 의사를 낮출 수 있는 '광고' 표시 없이 자연스러운 상위노출로 구매 전환의 기회를 높입니다. 쿠팡 검색 결과에서 광고 표시가 붙은 상품보다 자연 노출(쿠팡 랭킹순) 상위 상품이 소비자에게 더 신뢰를 줄 수 있습니다.

## 3. 상품리뷰 — 고객의 선택을 돕는 REVIEW

실제 구매자의 자발적 리뷰가 축적될 수 있도록 리뷰와 고객 경험 관리 전략을 지원합니다.

## 4. 트래픽 — 바로 확인되는 순위와 유입량

방문자 수보다 중요한 것은 유입의 질입니다. 유입 경로와 고객 행동을 분석하고, 상품에 적합한 정상적인 유입 확대 전략을 설계합니다. 검색 순위와 유입량 변화를 바로 확인할 수 있습니다.

## 5. ERP — 자체 ERP 운영으로 더 쉽고 빠른 신청

건별로 일일이 요청할 필요 없이 원하는 서비스를 간편하게 신청하고, 진행 현황까지 실시간으로 확인할 수 있습니다.

## 6. Plus+ Service — 더 넓은 매출 기회를 위한 연계 프로그램

일상 속 추천이 구매로 이어지도록, SNS 트렌드를 반영한 쿠팡 추천템·실사용 후기 등 맞춤형 콘텐츠를 제작하고 인플루언서 시딩으로 상품 인지도를 확보합니다. 활용 채널: 유튜브, 인스타그램, 틱톡, X, 스레드.

## 7. 데이터 — 상위 판매자의 데이터를 한눈에

판매량부터 유입 키워드까지, 추정치가 아닌 실제 데이터를 기반으로 경쟁사 분석 정보를 제공합니다. 예: 경쟁 상품 판매량 추이, 옵션별 판매량 TOP3.

## 8. 바이럴 마케팅 — 새로운 유입 경로, 더 넓어지는 판매 기회

상품별 타깃 분석을 통해 적합한 카페와 커뮤니티를 선별하고, 효과적인 외부 유입을 유도합니다. 활용 채널: 네이버 카페, 뽐뿌, 에펨코리아, 다음 카페.

## 서비스 목록

${SERVICES.map((s) => `### ${s.name}\n\n${s.summary}`).join('\n\n')}

## 자주 묻는 질문 (FAQ)

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## 무료 컨설팅

일 매출 500만원 어렵지 않습니다. 지금, 퀵업으로 빠른 판매 성장을 시작해 보세요.

${contactLines(base)}
`;
}
