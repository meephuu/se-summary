import type { ReactNode } from 'react'
import styles from './Question.module.css'

export type QKind = 'เขียน' | 'วาด' | 'คำนวณ' | 'ถูก/ผิด' | 'จับคู่' | 'เติมคำ' | 'แก้โค้ด'

interface QProps {
  /** question number shown on the card */
  n: number | string
  /** kind of answer the question wants */
  kind?: QKind
  /** true = based on last year's exam note (shows a badge) */
  past?: boolean
  children: ReactNode
}

/** A written / drawing question. Put the model answer in <Ans> inside it. */
export function Q({ n, kind = 'เขียน', past, children }: QProps) {
  return (
    <section className={styles.card}>
      <div className={styles.head}>
        <span className={styles.no}>ข้อ {n}</span>
        <span className={styles.kind}>{kind === 'วาด' ? '✏️ วาด' : kind}</span>
        {past && <span className={styles.past}>แนวข้อสอบปีก่อน</span>}
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  )
}

/** Collapsible model answer inside a <Q>. */
export function Ans({ label = 'ดูเฉลย', children }: { label?: string; children: ReactNode }) {
  return (
    <details className={styles.ans}>
      <summary>{label}</summary>
      <div className={styles.ansBody}>{children}</div>
    </details>
  )
}

/** Heading block that starts the practice part of a chapter. */
export function PracticeIntro({ written, choice }: { written: number; choice: number }) {
  return (
    <p className={styles.intro}>
      ข้อเขียน/วาด <b>{written}</b> ข้อ · ช้อยส์ <b>{choice}</b> ข้อ — ลองตอบในกระดาษก่อนแล้วค่อยกด <b>ดูเฉลย</b>
    </p>
  )
}
