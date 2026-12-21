// content/activities/*.md を読み込んで活動記事の一覧を作る（要件F2，F5）．
// 記事を追加するときは，content/activities に md ファイルを1つ追加してPRを出すだけでよい．
import { marked } from 'marked'

export type Activity = {
  slug: string
  title: string
  date: string // YYYY-MM-DD
  summary: string
  image?: string // カード用の画像．frontmatterの image，なければ本文の最初の画像
  html: string
}

const files = import.meta.glob('../../content/activities/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parse(path: string, raw: string): Activity {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  let body = raw
  if (m) {
    for (const line of m[1].split(/\r?\n/)) {
      const i = line.indexOf(':')
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '')
    }
    body = m[2]
  }
  return {
    slug,
    title: meta.title ?? slug,
    date: meta.date ?? '',
    summary: meta.summary ?? '',
    image: meta.image ?? body.match(/!\[[^\]]*\]\(([^)\s]+)/)?.[1],
    html: marked.parse(body, { async: false }),
  }
}

export const activities: Activity[] = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .filter((a) => !a.slug.startsWith('_')) // _で始まるファイルはテンプレート扱いで非公開
  .sort((a, b) => b.date.localeCompare(a.date))

export const findActivity = (slug: string) => activities.find((a) => a.slug === slug)

export const formatDate = (d: string) => d.replaceAll('-', '.')
