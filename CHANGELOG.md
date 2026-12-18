# Changelog

- 문의 gs.lee@konghq.com
- 경로는 **상위 메뉴 > 하위 메뉴(섹션) > 항목** 형식입니다.

---

## 2026.12.18.6b24a134

### 추가

- AI > AI Gateway > 대표 기능 : 지능형 라우팅 - 작업 유형 분류 · 품질×비용으로 모델 선택, Vector DB 불필요
- AI > AI Gateway > 데모 : 지능형 라우팅 시나리오

### 변경

- AI Management > AI Cost Management : 예산 알림 채널 Webhook 지원 반영 (데모 알림은 Slack · Email)

## 2026.12.10.6b1aaa19

### 추가

- AI > AI Gateway > 전환 방식 : kong-harnesses 내용 추가

## 2026.12.09.6b18a335

### 추가

- API > API Gateway > 양자내성 암호화 : TLS 1.3 하이브리드 키 교환 방식 추가
- AI > AI Gateway > AI 비용 절감 시뮬 : 산업별 월간 지출 규모에 비용 통제를 순차 적용해 월·연 절감 효과 추정

## 2026.11.27.6b091356

### 추가

- AI > Access Management > Token Vault : 데모 추가

### 변경

- AI Gateway > 경쟁 제품 비교 : Endpoint DLP를 마지막 탭으로 재 추가
- 인프라 구성 > 권장 사이징 > AI Gateway : 티어(S/M/L/XL) 기준으로 통일, 구성 예·Redis 산정을 티어 선택에 연동

### 삭제

- AI > Access Management > Token Vault : 요청 흐름, 자격 증명 유형, 구성 절차, 선택 기준, 활용 내용
- 인프라 구성 > 권장 사이징 > AI Gateway : 도입 단계별 기준표(티어와 이중 기준)

## 2026.11.23.6b044230

### 추가

- AI > Access Management : 개요, Users, Groups, Identity Providers, Token Vault, Virtual keys
- API > Identity : 개요, Principals, Authorization servers

### 변경

- AI > Access Management > Token Vault : 데모 목업(Alice · Bob · MCP · Vault 주입) 추가

- AI > Access Management > Token Vault : 요청 흐름 · 자격 증명 유형 · 구성 절차 · 선택 기준 · 활용 제거

## 2026.11.21.6b016c03

### 추가

- 인프라 구성 > 네트워크 정책 : Konnect의 경우 필요한 네트워크 정책 안내

### 변경

- AI Management > AI Cost Management : 대시보드를 Konnect 기준으로 변경

## 2026.11.13.6af6f847

### 추가

- 자료실(Library) : (한국어 한정) 좌측 레일. 백서·가이드·소개 자료
- AI Gateway 2.0 > 기능 변경 · 개선 : Rate Limit 캘린더 윈도우 vs 롤링 윈도우 비교
- AI Gateway 2.0 > 릴리스 · 지원 정책 : 마이너 시퀀스(Rolling·Stable) 지원·선셋 간트

### 변경

- AI Gateway 2.0 > 기능 변경 · 개선 · 마이그레이션 : Rate Limit policies[]·partition_by·바인딩 안내 보강

## 2026.11.11.6af48730

### 추가

- Kong 소개, AI Gateway 소개, API Gateway 소개를 구분하는 토글 추가 : 좌측 상단
- Kong Enterprise(EE), Kong Konnect(SaaS) 내용 구분 토글 추가 : 좌측 하단
- 정보 아이콘 추가
  - 좌측 하단
  - 신규 버전 확인 및 다운로드 버튼
- Kong 소개 > 개요: AI Gateway, API Gateway 바로가기를 설명 패널 안으로 추가
- AI Gateway 소개 > AI Management 추가

### 변경

- 상단 메뉴 형식을 좌측 메뉴 형식으로 변경
- AI Gateway 2.0 > 기능 변경 · 개선 > LLM 비용 산정: v1·v2 추정과 제공사 실청구를 비교하는 그래프 추가

## 2026.11.09.6af12729

### 추가

- AI Gateway > 경쟁 제품 비교
  - Public Cloud 추가
  - 범주별 커버 영역 도식화
- 라이선스 모델 > 가격 기준 : 설명 추가

### 변경

- Kong 기업 소개: 섹션 순서를 개요 → 시장의 변화 → Kong 플랫폼 → 증명된 신뢰성 → 고객 사례 → 연혁으로 조정. 연혁·글로벌 거점을 별도 섹션으로 분리

## 2026.11.06.6aedbacb

### 추가

- Event Gateway > 정책 동작: Event Gateway 3.0에서 추가된 요청 규칙·레코드 변환·필드 마스킹·Backend 인증 탭 설명 추가
- 보안 및 규제 매핑 > 과기부 Agentic AI 제로트러스트: 안내서 53개 보안 기능의 Kong 대응 범위 추가. Kong이 맡으면 대응으로 표기하고, 그 밖에 필요한 통제는 추가 필요 요소에 적음

### 변경

- 라이선스 모델 > 가격 구조: 
  - 기존 규모 별 구성 규모 예시를 가격 구조로 이동
  - 요소별 최소 수량을 카드 우측 상단 필로 표시

### 삭제

- Event Gateway > 데모: 인터랙티브 데모 섹션 삭제

## 2026.11.03.6ae9ed14

### 추가

- AI Gateway 2.0 > 신규 기능 > MCP 번들링과 1.x listener 모드 비교
- AI Gateway > AI GW 1.0 & 2.0: 배경 · 대칭 비교 · 선택 기준 · 2.0 링크
- AI Gateway > 전환 방식: 개별 도구 항목 추가

### 변경

- AI Gateway > 핵심 기능 : 플러그인 표현을 정책·요청 흐름으로 정리
- AI Gateway > 경쟁 제품 비교 : 탭별 지원 항목 수 요약 막대 추가
- 인프라 구성 > 권장 사이징 : 사이징 선택에 따른 필요 자원 표기

### 삭제

- Agent Gateway > 개요 > 2.0 Agent 엔티티 안내 박스

## 2026.11.02.6ae86a09
### 추가
- AI Gateway > 경쟁 제품 비교 > Data Platform(Databricks, Snowflake)
- 언어: 번체 중국어(`zh-Hant`, 대만/홍콩 표현) · 간체를 `zh-Hans`로 구분

### 변경

- AI Gateway > 대표 기능 개요
  - PII Sanitizer: 평가셋 비교를 세로 그룹 막대 차트로 통합 · 유형별 누출률 · 항목 의미 정리
  - 시맨틱 캐시·가드·라우팅·토큰 압축·킬 스위치·가상 키 동작 도식 추가
  - PII Sanitizer · 토큰 압축에 Docker Hub 이미지 링크 추가
  - Kong/OpenAI/Mozilla 누출률 비교

- AI Gateway > 경쟁 제품 비교
  - AI DLP 비교를 Endpoint AI Security 탭으로 통합
  - API7 · IBM API Connect를 Legacy APIM 탭으로 통합
  - FortiAIGate · Netskope · Portkey를 AI Runtime Security 탭으로 통합

---


## 2026.10.29.9b351b37
### 추가

- AI Gateway > AI Gateway 2.0
- 언어: 간체 중국어(`zh`, 영문 기준 · 공식 문어체 보정)
- Agent Gateway > A2A Proxy 적용 기준: Service·Route만 vs ai-a2a-proxy 판단 · 장점 · 동작 차이

### 변경

- Agent Gateway > A2A Proxy: 흐름 SVG·카피 정리
- 사이드바 다운로드·버전 박스 및 변경 이력 모달 문구에 EN·JA 적용

## 2026.10.28.63575106
### 추가

- 인프라 구성 > 권장 사이징 > API Gateway: Redis S·M·L 항목 및 용도 설명 추가

### 변경

- 인프라 구성 > 권장 사이징: 섹션 소개 문구 정리

## 2026.10.28.df84c27f
### 추가

- Agent Gateway > AI Agent 보안 사례: Cohere(Qwen3.8 무단 업로드 시도) 사례 추가
- AI Gateway > 경쟁 제품 비교 > Kong vs IBM API Connect 탭 추가

### 변경

- Agent Gateway > AI Agent 보안 사례: 각 카드 핵심 원인 아래 Kong 접근 방식 추가
- AI Gateway > 규제 · 컴플라이언스 섹션 제거 (보안 및 규제 매핑으로 통합)
- 라이선스 > 호출량 산정: Stream(TCP/TLS) 세션 산정 방식 추가
- API Gateway > 성능 · 확장성: GigaOm Benchmark 2025 수치로 갱신
- AI Gateway > 경쟁 제품 비교
  - 기존 LiteLLM 단일에서 Pure AI Gateway(LiteLLM·Portkey·Bifrost)를 대상으로 변경

## 2026.10.22.6ad99f11
### 변경

- AI Gateway > 경쟁 제품 비교 > LiteLLM 공급망 사고
  - 10월 21일 PyPI 1.107.0 사고 추가
  - 3월 24일 · 8월 11일 · 10월 21일 타임라인

## 2026.10.19.6ad5f6a0
### 변경

- 인프라 구성 > 권장 사이징 가독성 개선

## 2026.10.19.6ad56817
### 변경

- Event Gateway를 상단 메뉴 단독 항목으로 분리
- Event Gateway 필요성 및 Virtual Cluster 동작 예시 추가
- 라이선스 모델 > 가격 구조에 Event Gateway, Insomnia 추가

## 2026.10.16.6ad1ab81

### 변경

- API7 비교 설명 개선

## 2026.10.14.80c47eac

### 추가

- 다국어 지원을 메인 스트림에 포함
- Light / Dark 모드

## 2026.10.12.8b884563

### 추가

- API Gateway > Kafka Plugins
- API Gateway > Event Gateway

## 2026.10.09.6ac851b8

### 추가

- Insomnia > Postman 마이그레이션
- Insomnia > AI 연동

## 2026.10.08.1a004

### 추가

- API Gateway > 데모 > 시나리오 **부서 인가**

### 변경

- API Gateway > API 보안 예시
  - 제목·서사를 **2026년 금융권의 다발적 개인정보 유출**로 확대
  - 조회 API 남용, API 인벤토리(자산관리), Gateway 관리 일원화, 탐지 요지 반영
