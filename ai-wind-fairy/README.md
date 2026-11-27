# AI 바람 요정 🪁

유아(만 3~5세)가 바람 소리에 맞춰 '하늘을 나는 연'의 움직임을 몸으로 표현하는 웹 놀이 도구입니다.
순수 HTML + CSS + JavaScript 로 만들어서 빌드 없이 그대로 GitHub Pages 에 올릴 수 있어요.

## 폴더 구조
```
index.html        화면 구조
css/style.css     디자인
js/app.js         놀이 진행·효과음(Web Audio 합성)·캔버스 애니메이션
assets/*.png      요정(표정 4종), 새(날갯짓 2프레임), 나뭇잎, 구름, 연 아이콘
tools/make_assets.py  PNG 이미지를 다시 만들고 싶을 때 (python3 + Pillow, tools 폴더에서 실행)
```

## GitHub Pages 로 올리기
1. 이 폴더 안의 파일을 저장소 맨 위(루트)에 그대로 올립니다.
2. 저장소 Settings → Pages → Branch 를 `main` / `(root)` 로 선택하고 저장합니다.
3. 잠시 뒤 `https://<아이디>.github.io/<저장소이름>/` 에서 열립니다.

## 알아둘 점
- 효과음은 파일 없이 브라우저에서 직접 합성하므로 인터넷이 약해도 즉시 재생됩니다. (글꼴만 구글 폰트라 오프라인이면 기본 글꼴로 보입니다.)
- 'AI로 새 바람 만들기'는 Claude 안에서 열었을 때만 동작합니다. GitHub Pages 에서는 이 항목이 자동으로 숨겨집니다.
- 소리 재생은 브라우저 정책상 '놀이 시작!' 버튼을 눌러야 시작됩니다.
