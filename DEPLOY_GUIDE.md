# Renderへのデプロイガイド

このアプリのバックエンドサーバーをRenderにデプロイする手順です。

## 前提条件

- Renderアカウント（https://render.com で無料登録可能）
- GitHubアカウント
- このプロジェクトをGitHubリポジトリにプッシュ

## デプロイ手順

### ステップ1: GitHubにプッシュ

```bash
cd /home/ubuntu/kyukanazukai-app
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/kyukanazukai-app.git
git branch -M main
git push -u origin main
```

### ステップ2: Renderでサービスを作成

1. https://render.com にログイン
2. ダッシュボードから「New +」をクリック
3. 「Web Service」を選択
4. GitHubリポジトリを接続
5. 以下の設定を入力：

| 項目 | 値 |
|------|-----|
| Name | `kyukanazukai-api` |
| Runtime | `Node` |
| Build Command | `pnpm install && pnpm build` |
| Start Command | `pnpm start` |
| Plan | `Free` |

6. 「Create Web Service」をクリック

### ステップ3: デプロイ完了を待つ

- Renderがビルドとデプロイを自動で実行します
- 完了後、サービスのURLが表示されます（例：`https://kyukanazukai-api.onrender.com`）

### ステップ4: アプリの環境変数を更新

デプロイ後、アプリ側で以下の環境変数を設定します：

```bash
export EXPO_PUBLIC_API_URL="https://kyukanazukai-api.onrender.com"
```

または、`app.config.ts` で直接設定：

```typescript
const env = {
  apiUrl: "https://kyukanazukai-api.onrender.com",
  // ...
};
```

## トラブルシューティング

### ビルドが失敗する場合

1. ローカルでビルドテスト：
   ```bash
   pnpm build
   pnpm start
   ```

2. ログを確認：
   - Renderダッシュボードの「Logs」タブを確認

### APIが応答しない場合

1. ヘルスチェック：
   ```bash
   curl https://kyukanazukai-api.onrender.com/api/health
   ```

2. CORS設定を確認：
   - サーバーのCORS設定が正しいか確認

## 無料プランの注意事項

- Renderの無料プランは15分間アクティビティがないと自動で停止します
- 初回アクセス時は起動に30秒程度かかる場合があります
- 月間の無料時間に制限があります

## 本番環境への移行

より安定した運用には、有料プランへのアップグレードを検討してください。
