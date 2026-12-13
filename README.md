# 멘즈픽 (Mens Pick)

릴스에서 소개한 제품을 번호로 바로 찾는 큐레이션 페이지.

- 라이브: https://mens-pick.kr/
- 구조: `index.html` + `styles.css` + `app.js` + `data.json` + 상품 이미지(`assets/items/`)
- 호스팅: GitHub Pages (`main` 브랜치 루트), 커스텀 도메인 `mens-pick.kr` (`CNAME`)

## 상품 추가하는 법

1. 상품 이미지를 `assets/items/`에 `번호.jpg`로 넣습니다. (예: `02.jpg`)
2. `data.json`의 `items` 배열에 항목을 추가합니다.

```json
{
  "no": "02",
  "name": "상품명",
  "category": "키덜트",
  "price": 19900,
  "discount": 10,
  "image": "assets/items/02.jpg",
  "link": "https://link.coupang.com/a/..."
}
```

3. 커밋 후 `main`에 push하면 1~2분 안에 반영됩니다.
