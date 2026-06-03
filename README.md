# board-game-circle-recreation

6年生を送る会に実施する経営シミュレーションゲームで使用するアプリです。

本番はオフライン環境でもいいように、
ローカルサーバーを立てて実行することを想定しています。

ベースとなった画像(スライド)はNotebookLMで作成しています。

[Vercel](https://board-game-circle-recreation.vercel.app/game)

## ディレクトリ構造

```
board-game-circle-recreation
├─ my-app
│  ├─ app
│  │  ├─ favicon.ico
│  │  ├─ game
│  │  │  └─ page.tsx
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  └─ page.tsx
│  ├─ eslint.config.mjs
│  ├─ next.config.ts
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ postcss.config.mjs
│  ├─ public
│  │  └─ slides
│  │     ├─ ending
│  │     │  ├─ end-balance.png
│  │     │  ├─ end-big.png
│  │     │  └─ end-love.png
│  │     ├─ intro
│  │     │  ├─ intro-1.png
│  │     │  └─ intro-2.png
│  │     ├─ problem
│  │     │  ├─ q1-problem.png
│  │     │  ├─ q2-problem.png
│  │     │  ├─ q3-problem.png
│  │     │  ├─ q4-problem.png
│  │     │  └─ q5-problem.png
│  │     ├─ result
│  │     │  ├─ q1-A-result-1.png
│  │     │  ├─ q1-A-result-2.png
│  │     │  ├─ q1-B-result-1.png
│  │     │  ├─ q1-B-result-2.png
│  │     │  ├─ q2-A-result-1.png
│  │     │  ├─ q2-A-result-2.png
│  │     │  ├─ q2-B-result-1.png
│  │     │  ├─ q2-B-result-2.png
│  │     │  ├─ q3-A-result-1.png
│  │     │  ├─ q3-A-result-2.png
│  │     │  ├─ q3-B-result-1.png
│  │     │  ├─ q3-B-result-2.png
│  │     │  ├─ q4-A-result-1.png
│  │     │  ├─ q4-A-result-2.png
│  │     │  ├─ q4-B-result-1.png
│  │     │  ├─ q4-B-result-2.png
│  │     │  ├─ q5-A-result-1.png
│  │     │  ├─ q5-A-result-2.png
│  │     │  ├─ q5-B-result-1.png
│  │     │  └─ q5-B-result-2.png
│  │     └─ title
│  │        └─ title.png
│  └─ tsconfig.json
├─ README.md
└─ repomix-output.xml

```
