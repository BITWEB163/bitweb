# bitweb
BitCluster Web project


Vite＋React＋TypeScript．GitHub Pages で公開．

## 開発

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ に出力
```

## 公開（GitHub Pages）

1. リポジトリを public にする（無料のOrganizationではpublicのみPagesが使える）．
2. Settings → Pages → Source を「GitHub Actions」にする．
3. main に push すると `.github/workflows/deploy.yml` が自動でビルドして公開する．
   - 公開URL：`https://bitweb163.github.io/<リポジトリ名>/`
   - リポジトリ名を `bitweb163.github.io` にした場合は `https://bitweb163.github.io/`

## よく触るファイル

| やりたいこと | ファイル |
| --- | --- |
| キャッチコピー・入部フォームURLを変える | `src/data/site.ts` |
| メンバーを追加・掲載同意を反映する | `src/data/members.ts`（`consent: true` の人だけ表示） |
| 活動記事を追加する | `content/activities/` に md を追加（`_template.md` をコピー） |
| 見た目を変える | `src/styles.css` |

## 注意

- ページURLは `#/members` のようなハッシュ形式．GitHub Pages で直リンク・再読み込みしても404にならないため．
- public リポジトリなので，APIキーや掲載同意のない個人情報はコミットしない．
