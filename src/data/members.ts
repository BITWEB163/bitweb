// メンバー情報．
// 要件N6：本人の掲載同意（consent: true）を得たメンバーだけがサイトに表示される．
// photo は public/images/members/ に置いたファイル名（省略すると頭文字を表示）．
export type Member = {
  name: string
  kana?: string // ふりがな（名前の上に表示）
  role: string
  github?: string
  photo?: string
  bio?: string // 自己紹介（80字前後）
  consent: boolean
}

export const members: Member[] = [
  { name: '西出 莉生', kana: 'にしで りお', role: '代表', github: 'riodesu03017', photo: 'nishide.jpg',
    bio: '情報工学科1年．AIが体から感情を生む「PEAI」を研究していて，1年生で学会発表もしました．ロボットアームやLEDツリーなど，作りながら考えるのが好きです．気軽に話しかけてください！',
    consent: true },
  { name: '野倉 士央', kana: 'のくら しおう', role: '副代表', github: 'ShiouNokura', photo: 'nokura.jpg',
    bio: '情報工学科1年。\n普段は情報技術を中心に学びながら、プログラミングやものづくりなど、幅広い分野に興味を持って活動しています。\nまた、新しいことに挑戦することが好きで、プログラミングや電子工作など、興味を持った分野には積極的に取り組んでいます。',
    consent: true },
  {
    name: '平井 柊真',
    kana: 'ひらい とうま',
    role: 'メンバー',
    photo: 'hirai.jpg',
    bio: '情報工学科1年,ゲーム大好きで色んなゲームしてます！\n超マイペースで明るく温厚なので気軽に関わってどうぞ\nゲームの話はもちろん、IT系の話や何気ない雑談も大歓迎！ 気づいたら仲良くなっている、そんなゆるい関係を築けたら嬉しいです。\nよろしくお願いします！',
    consent: true,
  },
  {
    name: '次廣 恒星',
    kana: 'つぎひろ こうせい',
    role: 'メンバー',
    photo: 'tsugihiro.jpg',
    bio: '情報工学科2年の次廣です。\nHTMLやCSSなど色々な事をやっております。\nゲームやアニメ、料理やご飯など色々な物が好きです。\n力になれるかわかりませんがいつでも相談してください。',
    consent: true,
  },
  { name: '松岡 桃瑠', role: 'メンバー', github: 'toru20070610-ai', consent: false },
]

// 顧問（部員の人数には含めない）
export const advisors: Member[] = [
  {
    name: '宮内 新',
    kana: 'みやうち あらた',
    role: '顧問（学部長・教授）',
    photo: 'miyauchi.jpg',
    bio: '慶應義塾大学大学院 工学研究科で博士課程を修了．東京都市大学で情報工学部の学部長や大学院教授を務め，「AI特論」などを担当した後，現職．',
    consent: true,
  },
]

// 表示順：代表 → 副代表 → 顧問 → その他のメンバー
const vice = members.findIndex((m) => m.role === '副代表') + 1
export const publicMembers = [...members.slice(0, vice), ...advisors, ...members.slice(vice)].filter((m) => m.consent)
