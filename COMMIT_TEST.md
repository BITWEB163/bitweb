# コミットテスト手順

Bitweb メンバー全員が、このリポジトリにコミット・push・PR作成できるかを確認するテストです。

## 対象メンバー

| 名前 | GitHub ID | 状態 |
|---|---|---|
| 西出莉生 | riodesu03017 | ☐ |
| 桑山大輝 | fyeris | ☐ |
| 野倉士央 | ShiouNokura | ☐ |
| 松岡桃瑠 | toru20070610-ai | ☐ |

## 手順

1. リポジトリをクローン

   ```bash
   git clone https://github.com/BITWEB163/bitweb.git
   cd bitweb
   ```

2. 自分用のブランチを作成

   ```bash
   git switch -c test/<自分のGitHub ID>
   ```

3. `members/TEMPLATE.md` をコピーして `members/<自分のGitHub ID>.md` を作成し、中身を書き換える

   ```bash
   cp members/TEMPLATE.md members/<自分のGitHub ID>.md
   ```

4. コミットして push

   ```bash
   git add members/<自分のGitHub ID>.md
   git commit -m "add: <自分のGitHub ID> member file"
   git push -u origin test/<自分のGitHub ID>
   ```

5. GitHub で Pull Request を作成
   - タイトル:`コミットテスト:<自分のGitHub ID>`
   - 説明欄に `Closes #<自分のIssue番号>` と書く

6. 他のメンバー1人にレビューしてもらい、承認後にマージ

## 完了条件

- `members/` に4人分のファイルがそろっている
- 4件の PR がすべてマージされている

## うまくいかないとき

| 症状 | 原因と対処 |
|---|---|
| push で `403` / `Permission denied` | Organization の招待を承認していない、または Write 権限がない → 莉生に連絡 |
| `Authentication failed` | パスワードではなく Personal Access Token か GitHub CLI(`gh auth login`)でログインする |
| main に直接 push できない | 正常です(ブランチ保護)。ブランチを切って PR を出す |
