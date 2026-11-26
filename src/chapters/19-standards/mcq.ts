import { makeSet } from '../quiz/mc'

export const standards = makeSet('standards', 'บท 19 · Software Standards', 'ISO/IEC 29110', [
  {
    q: 'ข้อใด<strong>ถูก</strong>เกี่ยวกับ ISO/IEC 29110',
    choices: [
      'ออกแบบมาสำหรับองค์กรขนาดใหญ่เกิน 500 คน',
      'เป็นมาตรฐานสำหรับ Very Small Entities (ไม่เกิน 25 คน)',
      'ตรวจเฉพาะ security process',
      'ใบรับรองไม่มีวันหมดอายุ',
    ],
    answer: 1,
    past: true,
  },
  {
    q: 'ISO/IEC 29110-5-1 ตรวจ 2 process ใด',
    choices: ['PM และ SI', 'QA และ QC', 'Dev และ Ops', 'SCM และ SQA'],
    answer: 0,
  },
  {
    q: 'SI process มีกี่ activity',
    choices: ['4', '5', '6', '22'],
    answer: 2,
    explain: 'PM = 4 activities · SI = 6 activities · work products = 22',
  },
  {
    q: 'practice ที่ทำได้ 60% จะได้ rating ใด',
    choices: ['NI', 'PI', 'LI', 'CI'],
    answer: 2,
    explain: 'LI = Largely achieved (>50–90%, score 0.7)',
  },
])
