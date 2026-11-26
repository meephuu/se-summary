import type { Question, QuizSetData } from '../../components/quiz/Quiz'

/** Compact way to write one multiple-choice question.
 *  `q` and `explain` are HTML; `answer` is the index (0 = a) or several indexes. */
export interface MC {
  q: string
  choices: string[]
  answer: number | number[]
  explain?: string
  /** true = based on last year's exam note */
  past?: boolean
}

export function makeSet(id: string, title: string, topic: string, list: MC[]): QuizSetData {
  return {
    id,
    title,
    topic,
    by: 'ช้อยส์',
    questions: list.map(
      (m, i): Question => ({
        n: i + 1,
        parts: [(m.past ? '<span class="past-tag">แนวปีก่อน</span> ' : '') + m.q],
        img: [],
        choices: m.choices,
        answer: Array.isArray(m.answer) ? m.answer : [m.answer],
        explain: m.explain,
      }),
    ),
  }
}
