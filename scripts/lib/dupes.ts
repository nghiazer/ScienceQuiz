/* Phát hiện câu hỏi trùng hoặc gần trùng. Dùng chung cho check-data và check-dupes. */
import type { Question } from '../../src/types/quiz'

export interface AllowEntry { a: string; b: string; reason: string }
export interface DupeReport { errors: string[]; warnings: string[] }

const STOP = new Set(['và', 'là', 'của', 'các', 'những', 'một', 'the', 'a', 'an', 'of', 'is', 'in', 'to', 'and'])

export function normalize(s: string): string {
  return s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim()
}

export function tokens(s: string): Set<string> {
  return new Set(normalize(s).split(' ').filter((w) => w.length > 1 && !STOP.has(w)))
}

/**
 * Toán: số một chữ số, emoji và dấu phép tính mang nghĩa ("🐱 + 🐱 = 12" khác "🐶 × 🐶 = 12"),
 * nên giữ lại chúng khi so sánh thay vì bỏ như với câu chữ.
 */
const MATH_SYMBOLS = /\d+|\p{Extended_Pictographic}|[+\-−×÷=<>□?★]/gu
export function mathTokens(s: string): Set<string> {
  const t = tokens(s)
  for (const m of s.normalize('NFC').match(MATH_SYMBOLS) ?? []) t.add(`#${m}`)
  return t
}
const mathNormalize = (s: string) => s.toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim()

export function jaccard(a: Set<string>, b: Set<string>): number {
  let inter = 0
  for (const x of a) if (b.has(x)) inter++
  const union = a.size + b.size - inter
  return union === 0 ? 0 : inter / union
}

const SIM_ERROR = 0.65
// Khác chủ điểm (cùng môn; Tiếng Anh: cùng thì): giống từ mức này là lỗi — trước đây chỉ cảnh báo, nên câu lặp giữa các chủ điểm lọt qua.
const SIM_CROSS = 0.8
// Toán khác chủ điểm: đề giống vừa phải mà cùng đáp án đúng thường là cùng một bài viết lại (vd. "36 : □ = □" ở hai chủ điểm).
const SIM_CROSS_MATH_SAME_ANSWER = 0.6
// Câu ngữ pháp Tiếng Anh và câu Toán ngắn, theo dạng bài nên giống nhau nhiều hơn: nới ngưỡng, và đáp án đúng được phép lặp (vd. "doesn’t", "12").
const SIM_ERROR_EN = 0.8

/**
 * Câu Tiếng Anh có dạng bài (task, chủ điểm Ôn tập Unit 1–4): đề bài thường giống nhau ("Find the odd one out."),
 * nên so sánh cả lời đọc, tranh (mã emoji) và bộ đáp án đã sắp xếp.
 */
const taskExtra = (q: Question) => {
  if (q.subject !== 'english' || !q.task) return ''
  const pic = q.picture ? `pic${[...q.picture].map((c) => c.codePointAt(0)?.toString(16)).join('')}` : ''
  return ` ${q.task} ${q.audio_en ?? ''} ${pic} ${[...q.options_en].sort().join(' ')}`
}
const englishText = (q: Question) => (q.subject === 'english' ? `${q.passage_en ?? ''} ${q.question_en}${taskExtra(q)}` : '')
const viText = (q: Question) => (q.subject === 'english' ? englishText(q) : q.question_vi)
const enText = (q: Question) => (q.subject === 'english' ? englishText(q) : q.question_en)
const answerText = (q: Question) => (q.subject === 'english' ? q.options_en[q.correctIndex] : q.options_vi[q.correctIndex])

interface Prepared {
  q: Question
  nvi: string
  nen: string
  viTok: Set<string>
  enTok: Set<string>
}

export function findDupes(qs: Question[], allow: AllowEntry[]): DupeReport {
  const errors: string[] = []
  const warnings: string[] = []
  const allowed = (a: string, b: string) =>
    allow.some((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a))

  // Chuẩn hoá và tách từ một lần cho mỗi câu (kho Tiếng Anh lên tới hàng nghìn câu).
  const prep: Prepared[] = qs.map((q) => {
    const math = q.subject === 'math'
    const norm = math ? mathNormalize : normalize
    const tok = math ? mathTokens : tokens
    return { q, nvi: norm(viText(q)), nen: norm(enText(q)), viTok: tok(viText(q)), enTok: tok(enText(q)) }
  })

  for (let i = 0; i < prep.length; i++) {
    for (let j = i + 1; j < prep.length; j++) {
      const a = prep[i]
      const b = prep[j]
      const p = a.q
      const q = b.q
      if (p.subject !== q.subject) continue
      const english = p.subject === 'english'
      const loose = english || p.subject === 'math'
      // Tiếng Anh: so sánh gần-trùng trong cùng một thì; trùng nguyên văn được kiểm tra riêng toàn kho bên dưới.
      if (english && p.topic !== q.topic) continue
      const pair = `${p.id} / ${q.id}`
      const sameSub = p.subtopic === q.subtopic

      // 1) Cùng nội dung câu hỏi: không cho phép allowlist.
      if (a.nvi === b.nvi || a.nen === b.nen) {
        errors.push(`${pair}: trùng nguyên văn câu hỏi (không được allowlist)`)
        continue
      }

      const sim = Math.max(jaccard(a.viTok, b.viTok), jaccard(a.enTok, b.enTok))
      const sameAnswer = !loose && sameSub && normalize(answerText(p)) === normalize(answerText(q))

      if (sameSub && sim >= (loose ? SIM_ERROR_EN : SIM_ERROR) && !allowed(p.id, q.id)) {
        errors.push(`${pair}: câu hỏi gần giống nhau (độ giống ${sim.toFixed(2)}) cùng chủ điểm ${p.subtopic}`)
      } else if (sameAnswer && !allowed(p.id, q.id)) {
        errors.push(`${pair}: cùng chủ điểm ${p.subtopic} và cùng đáp án đúng "${answerText(p)}"`)
      } else if (!sameSub && sim >= SIM_CROSS && !allowed(p.id, q.id)) {
        errors.push(`${pair}: câu hỏi gần giống nhau (độ giống ${sim.toFixed(2)}) khác chủ điểm`)
      } else if (
        !sameSub &&
        p.subject === 'math' &&
        sim >= SIM_CROSS_MATH_SAME_ANSWER &&
        normalize(answerText(p)) === normalize(answerText(q)) &&
        !allowed(p.id, q.id)
      ) {
        errors.push(`${pair}: khác chủ điểm nhưng đề giống nhau (độ giống ${sim.toFixed(2)}) và cùng đáp án đúng "${answerText(p)}"`)
      }
    }
  }

  // Tiếng Anh: không được trùng nguyên văn (kể cả khác thì) trên toàn kho.
  const seen = new Map<string, string>()
  for (const x of prep) {
    if (x.q.subject !== 'english') continue
    const first = seen.get(x.nen)
    if (first && first !== x.q.id) errors.push(`${first} / ${x.q.id}: trùng nguyên văn câu hỏi (không được allowlist)`)
    else seen.set(x.nen, x.q.id)
  }
  return { errors: Array.from(new Set(errors)), warnings }
}
