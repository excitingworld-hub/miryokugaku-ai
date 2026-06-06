# 魅力学 AI相談室 — Vercel デプロイ手順

魅力学（現代礼法）の理事長AIアバターと相談できるWebアプリです。
- フロント：React + Vite
- AI応答：Vercel サーバーレス関数 `api/chat.js` 経由で Claude API を呼ぶ
  （APIキーはサーバー側だけに保持。ブラウザには出ません）
- 知識：魅力学テキスト全文を `api/chat.js` の中に保持（外部DB不要）

```
miryokugaku-vercel/
├─ api/chat.js        ... 中継API（キーを守る・知識ベースを保持）
├─ src/App.jsx        ... チャット画面（/api/chat を呼ぶ）
├─ src/main.jsx
├─ index.html
├─ vite.config.js
├─ package.json
├─ .env.example
└─ .gitignore
```

---

## 必要なもの
- GitHub アカウント
- Vercel アカウント（GitHubでログイン可・無料枠でOK）
- Anthropic の APIキー（https://console.anthropic.com で取得）

---

## デプロイ手順（最短）

### 1. このフォルダをGitHubに上げる
```bash
cd miryokugaku-vercel
git init
git add .
git commit -m "魅力学 AI相談室 初期リリース"
# GitHubで空のリポジトリ「miryokugaku-ai」を作成してから:
git remote add origin https://github.com/＜あなた＞/miryokugaku-ai.git
git branch -M main
git push -u origin main
```

### 2. Vercelでプロジェクト作成
1. https://vercel.com → 「Add New… → Project」
2. 先ほどのGitHubリポジトリを選んで「Import」
3. Framework Preset は **Vite** が自動検出される（そのままでOK）
4. **デプロイ前に環境変数を設定**（次のステップ）

### 3. 環境変数を設定（最重要）
Vercelのプロジェクト画面 → **Settings → Environment Variables** で追加：

| Name | Value |
|------|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-...`（自分のキー） |

→ 保存したら「Deployments」から **Redeploy**。

### 4. 完成
発行されたURL（例：`https://miryokugaku-ai.vercel.app`）を開くと、
そのままチャットが使えます。お客様にこのURLを共有すればOKです。

---

## ローカルで試す場合
```bash
npm install
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env
npm run dev    # http://localhost:5173
```
※ `vercel dev` を使うと `/api/chat` もローカルで動きます
（`npm i -g vercel` → `vercel dev`）。

---

## 知識（テキスト）を更新したいとき
`api/chat.js` 内の `KNOWLEDGE_BASE`（バッククォートで囲まれた文章）を
書き換えて push するだけです。DBもバッチも不要です。

## 注意
- これはモック／デモ用途の構成です。本格運用時は、利用回数の制限や
  入力チェック、ログ管理などを追加すると安心です。
- 回答はAIによる生成であり、理事長本人の発言ではありません。
