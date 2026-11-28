import type { EnglishQuestionInput } from '../../../types/quiz'
import { GADGETS_SCHOOL } from './gadgets-school'
import { FREQUENCY } from './frequency'
import { PROGRESSIVE } from './progressive'
import { FOOD } from './food'
import { QUANTIFIERS } from './quantifiers'
import { NATURE_ANIMALS } from './nature-animals'
import { WAS_WERE } from './was-were'
import { ACTIONS } from './actions'
import { PAST_REGULAR } from './past-regular'
import { WRITING } from './writing'

/** Ôn tập Unit 1–4 theo sách trên lớp (lớp 3): mỗi câu có `task` = dạng bài như đề kiểm tra trên lớp. */
export const UNIT_REVIEW_QUESTIONS: EnglishQuestionInput[] = [
  ...GADGETS_SCHOOL,
  ...FREQUENCY,
  ...PROGRESSIVE,
  ...FOOD,
  ...QUANTIFIERS,
  ...NATURE_ANIMALS,
  ...WAS_WERE,
  ...ACTIONS,
  ...PAST_REGULAR,
  ...WRITING,
]
