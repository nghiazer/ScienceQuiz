import type { EnglishQuestion } from '../types/quiz'
import { PRESENT_SIMPLE_QUESTIONS } from './english/present-simple'
import { PRESENT_CONTINUOUS_QUESTIONS } from './english/present-continuous'
import { PAST_SIMPLE_QUESTIONS } from './english/past-simple'
import { UNIT_REVIEW_QUESTIONS } from './english/unit-review'

/**
 * Câu Tiếng Anh: 3 thì chuẩn Cambridge KET (A2) / PET (B1) + chủ điểm Ôn tập Unit 1–4 theo sách trên lớp (lớp 3).
 * 4 chủ điểm × 10 chủ điểm con; mục tiêu 100 câu mỗi chủ điểm con (1000 câu mỗi chủ điểm).
 */
export const ENGLISH_QUESTIONS: EnglishQuestion[] = [
  ...PRESENT_SIMPLE_QUESTIONS,
  ...PRESENT_CONTINUOUS_QUESTIONS,
  ...PAST_SIMPLE_QUESTIONS,
  ...UNIT_REVIEW_QUESTIONS,
].map((q) => ({ ...q, subject: 'english' as const }))
