# 홀키친 랜딩 페이지

키오스크 없는 매장을 위한 메뉴·주문·홀·주방 연결 서비스의 아이디어 검증용 사이트입니다. 서비스 이름은 가칭이며, POS/카드 단말기 연동이나 실제 주문·결제 기능은 포함하지 않습니다.

## 실행

```sh
npm ci
npm run dev
```

`http://localhost:5173/`에서 랜딩 페이지를, `http://localhost:5173/value.html`에서 별도 가치 제안 페이지를 확인할 수 있습니다.

## 빌드

```sh
npm run build
```

GitHub Pages 배포 시 저장소 하위 경로에 맞춰 빌드합니다.

```sh
VITE_BASE=/my-landing/ npm run build
```

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 빌드 및 Pages 배포를 실행합니다. 저장소 Settings → Pages에서 배포 소스를 GitHub Actions로 설정해야 합니다.

## 화면과 문서

- `/`: 제품 UX 데모, 이용 흐름, 운영 방식, FAQ, 브라우저 전용 관심 등록 폼
- `/value.html`: POS 연동형·POS 없는 운영 방식, 기대 가치와 검증 과제
- `docs/idea.md`: 아이디어 캔버스 및 검증 가정
- `docs/landing-spec.md`: 페이지 구조, 문구, UX 제약

관심 등록 폼은 데모 목적으로 localStorage에만 저장하며 이메일을 서버로 전송하지 않습니다.
