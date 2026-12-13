# 멘즈픽 번호판

쿠팡 쇼퍼블 `@mens.pick.kr` 릴스에서 소개한 상품을 번호로 찾는 링크 허브입니다.

- 라이브: https://fearofdata.github.io/mens-pick/
- 구조: `index.html` + `styles.css` + `app.js` + `data.json` + 상품 이미지

## 상품 추가하는 법

1. 상품 이미지를 `assets/items/`에 `번호.jpg`로 넣습니다. (예: `02.jpg`, 폴더가 없으면 만듭니다)
2. `data.json`의 `items` 배열 맨 위에 한 줄을 추가합니다. 번호는 최신 상품이 가장 큰 번호가 되도록 올립니다.

```json
{
  "no": "02",
  "name": "상품명",
  "category": "데스크테리어",
  "price": 39000,
  "discount": 15,
  "image": "assets/items/02.jpg",
  "link": "https://link.coupang.com/a/xxxx"
}
```

- `category`: `데스크테리어` / `차량` / `IT` / `키덜트` 중 하나
- `discount`: 할인율(%). 없으면 줄을 빼면 됩니다.
- `price`: 숫자만. `priceText`를 넣으면 표시 문구를 직접 지정할 수 있습니다.

3. `git add -A && git commit -m "add 02" && git push` 하면 10초 안에 라이브에 반영됩니다.

## 번호 직링크

- `?no=01` 또는 `#01` — 01번 상품만 보이는 화면. 릴스 고정 댓글·프로필 링크에 그대로 쓸 수 있습니다.
- `?cat=차량` — 카테고리 탭 직링크.
