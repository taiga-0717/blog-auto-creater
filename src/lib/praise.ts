export const GRADES = [
  '年長',
  '小1', '小2', '小3', '小4', '小5', '小6',
  '中1', '中2', '中3',
  '高1', '高2', '高3'
]

// 下の名前のイニシャルを「T」のような半角大文字1文字にそろえる
export function normalizeInitial(value: string): string {
  return value
    .trim()
    .replace(/[Ａ-Ｚａ-ｚ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[.．。\s]/g, '')
    .toUpperCase()
}

export function isValidInitial(value: string): boolean {
  return /^[A-Z]$/.test(value)
}

function todayJa(): string {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }))
  return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`
}

// テンプレ内の {学年} {名前} {日付} を置き換える
export function fillPraiseTemplate(template: string, grade: string, name: string): string {
  return template
    .replace(/\{学年\}/g, grade)
    .replace(/\{名前\}/g, name)
    .replace(/\{日付\}/g, todayJa())
    .trim()
}
