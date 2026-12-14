# Databricks SAT — 한국어 버전

Databricks **Security Analysis Tool (SAT)** 공식 문서 기반으로 작성된 **한국어 버전**입니다.

- **원문 기준**: v1.0.0 (커밋 23805b6)
- **원문 리포지토리**: https://github.com/databricks-industry-solutions/security-analysis-tool
- **원문 문서**: https://databricks-industry-solutions.github.io/security-analysis-tool/
- **한글 문서(배포)**: https://myplatforms.github.io/security-analysis-tool-ko/

SAT는 Databricks 계정 전체에서 누가 무엇에 액세스할 수 있는지(권한 분석)와 노트북·클러스터 구성에
노출된 하드코딩 시크릿(시크릿 스캔)을 하나의 Databricks App에서 보여 주는 도구입니다. v1.0.0부터 핵심
보안 모범사례 검사와 대시보드는 Governance Hub Security 탭으로 옮겨져 SAT에서 폐지되었습니다.

## ⚠️ 고지 (License / Attribution)

이 저장소는 Databricks, Inc.의 저작물을 **번역(수정)** 한 파생물입니다.

- 원본 문서/소스코드의 저작권은 **Copyright © Databricks, Inc.** 에 있습니다.
- 원본은 **Databricks License**(source-available, `LICENSE` 파일 참조)로 배포되며, 본 번역본도 동일 라이선스를 따릅니다.
- 이 저장소의 문서 파일(MDX)은 **원문을 한국어로 번역하여 수정**되었습니다. (각 파일 상단에 수정 고지 주석 포함)
- 원본 `LICENSE` 및 `NOTICE` 파일을 그대로 포함합니다.
- 번역 과정에서 의미가 왜곡되었을 수 있으므로, **정확한 최신 정보는 반드시 원문을 확인**하세요.

> 이 한국어 버전은 학습·참고 목적의 자료이며 Databricks가 공식적으로 지원(SLA)하지 않습니다.

## 문서 구성

| 영역 | 내용 |
|------|------|
| 개요 | SAT를 쓰는 이유, 프로젝트 지원 범위 |
| 기능 | SAT 앱, 권한 분석, 시크릿 스캔 |
| 설치 | 표준 설치(AWS·Azure·GCP), Terraform 설치(AWS·Azure·GCP) |
| 운영 | 사용법, 업그레이드, FAQ, 문제 해결 |

## 로컬 실행

```bash
npm install
npm run start      # 개발 서버
npm run build      # 정적 빌드 → build/
```

> `package.json`의 `overrides`로 **webpack을 5.101.2에 고정**했습니다. webpack 5.111.0의
> `ProgressPlugin` 스키마가 Docusaurus 3.9.2가 쓰는 `webpackbar`(옵션에 `name`·`color` 전달)와
> 충돌해 빌드가 실패하기 때문입니다. 이 고정을 제거하면 빌드가 깨질 수 있습니다.

## 배포

기본 배포는 **로컬 빌드 → `gh-pages` 브랜치 푸시**로 수행합니다. GitHub 호스티드 러너에서 이
의존성 트리에 대해 `npm` 설치가 간헐적으로 크래시("Exit handler never called")하기 때문입니다.

```bash
npm ci
npx docusaurus build          # → build/
cd build && git init -q && git checkout -b gh-pages \
  && git add -A && git commit -m "Deploy" \
  && git push -f git@github.com:myPlatforms/security-analysis-tool-ko.git gh-pages
```

GitHub Pages 소스는 `gh-pages` 브랜치(루트)로 설정되어 있습니다.
`.github/workflows/deploy.yml`은 수동 실행(`workflow_dispatch`)용으로 남겨 두었습니다.

## 원문 대비 변경 사항

- 문서(MDX)를 한국어로 번역
- `docusaurus.config.ts`: `baseUrl`, `organizationName`, `projectName`, 로케일(`ko`), 제목/태그라인/네비게이션/푸터(출처 표기)
- `sidebars.ts`, 랜딩 페이지(`src/pages/index.tsx`)의 UI 텍스트 한국어화
- 코드 블록·Terraform·CLI·리소스명·링크·앵커·이미지는 원문 그대로 유지
- 원문 `static/img`의 이미지 중 문서 어디에서도 참조하지 않는 이미지는 포함하지 않음
