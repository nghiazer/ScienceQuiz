import type { EnglishSkill, EnglishTask } from '../types/quiz'

export interface TaskMeta {
  skill: EnglishSkill
  /** câu hướng dẫn hiện trên đầu câu hỏi (giống đề trên lớp) */
  instruction_vi: string
  instruction_en: string
  /** câu hỏi phải có đúng 1 chỗ trống ___ */
  blank?: true
  /** bắt buộc có lời đọc audio_en */
  audio?: true
  /** bắt buộc có tranh emoji */
  picture?: true
  /** bắt buộc có đoạn đọc passage_en */
  passage?: true
}

/** Các dạng bài của đề kiểm tra trên lớp (trang "Các dạng bài kiểm tra" trong sách ôn tập). */
export const TASKS: Record<EnglishTask, TaskMeta> = {
  'listen-word': { skill: 'listening', instruction_vi: 'Nghe và chọn từ con nghe được.', instruction_en: 'Listen and choose the word you hear.', audio: true },
  'listen-number': { skill: 'listening', instruction_vi: 'Nghe và chọn số con nghe được.', instruction_en: 'Listen and choose the number you hear.', audio: true },
  'listen-sentence': { skill: 'listening', instruction_vi: 'Nghe và chọn đáp án đúng.', instruction_en: 'Listen and choose the correct answer.', audio: true },
  'picture-word': { skill: 'vocabulary', instruction_vi: 'Nhìn tranh và chọn từ đúng.', instruction_en: 'Look at the picture and choose the word.', picture: true },
  'circle-word': { skill: 'vocabulary', instruction_vi: 'Khoanh tròn từ đúng.', instruction_en: 'Circle the correct word.', blank: true },
  'odd-one-out': { skill: 'vocabulary', instruction_vi: 'Chọn từ khác loại.', instruction_en: 'Find the odd one out.' },
  'vocab-blank': { skill: 'vocabulary', instruction_vi: 'Chọn từ điền vào chỗ trống.', instruction_en: 'Fill in the blank.', blank: true },
  unscramble: { skill: 'vocabulary', instruction_vi: 'Sắp xếp chữ cái thành từ đúng.', instruction_en: 'Unscramble the letters.' },
  'read-yes-no': { skill: 'reading', instruction_vi: 'Đọc và trả lời Yes hoặc No.', instruction_en: 'Read and answer Yes or No.', passage: true },
  'read-true': { skill: 'reading', instruction_vi: 'Đọc và chọn câu đúng (True).', instruction_en: 'Read and choose the true sentence.', passage: true },
  'read-blank': { skill: 'reading', instruction_vi: 'Đọc và điền vào chỗ trống.', instruction_en: 'Read and fill in the blank.', passage: true },
  'grammar-choose': { skill: 'grammar', instruction_vi: 'Khoanh tròn đáp án đúng.', instruction_en: 'Circle the correct answer.', blank: true },
  'grammar-blank': { skill: 'grammar', instruction_vi: 'Chọn từ điền vào chỗ trống.', instruction_en: 'Fill in the blank.', blank: true },
  'verb-form': { skill: 'grammar', instruction_vi: 'Chọn dạng đúng của động từ trong ngoặc.', instruction_en: 'Choose the correct form of the verb in brackets.', blank: true },
  'match-qa': { skill: 'grammar', instruction_vi: 'Chọn câu trả lời hợp với câu hỏi.', instruction_en: 'Match the question and the answer.' },
  'find-mistake': { skill: 'grammar', instruction_vi: 'Tìm lỗi sai và sửa lại.', instruction_en: 'Find the mistake and correct it.' },
  punctuation: { skill: 'writing', instruction_vi: 'Chọn câu viết đúng chữ hoa và dấu câu.', instruction_en: 'Choose the sentence with correct capitals and punctuation.' },
  'correct-sentence': { skill: 'writing', instruction_vi: 'Chọn câu đúng.', instruction_en: 'Choose the correct sentence.' },
  'word-order': { skill: 'writing', instruction_vi: 'Sắp xếp các từ thành câu đúng.', instruction_en: 'Put the words in order.' },
  'picture-answer': { skill: 'writing', instruction_vi: 'Nhìn tranh và trả lời bằng một từ.', instruction_en: 'Look at the picture and answer with one word.', picture: true },
}

export const SKILLS: Record<EnglishSkill, { vi: string; en: string; emoji: string }> = {
  listening: { vi: 'Nghe', en: 'Listening', emoji: '🎧' },
  vocabulary: { vi: 'Từ vựng', en: 'Vocabulary', emoji: '🔤' },
  reading: { vi: 'Đọc hiểu', en: 'Reading', emoji: '📖' },
  grammar: { vi: 'Ngữ pháp', en: 'Grammar', emoji: '🧩' },
  writing: { vi: 'Viết', en: 'Writing', emoji: '✏️' },
}

export const SKILL_ORDER: EnglishSkill[] = ['listening', 'vocabulary', 'reading', 'grammar', 'writing']

/** Kỹ năng của một câu: câu có `task` theo dạng bài; câu thường tính là ngữ pháp. */
export const skillOf = (task: EnglishTask | undefined): EnglishSkill => (task ? TASKS[task].skill : 'grammar')
