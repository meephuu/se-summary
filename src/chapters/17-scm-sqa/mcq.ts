import { makeSet } from '../quiz/mc'

export const scmSqa = makeSet('scm-sqa', 'บท 17 + 18 · SCM + SQA', 'Umbrella activities', [
  {
    q: 'ข้อใด<strong>ผิด</strong>เกี่ยวกับ SCM',
    choices: [
      'SCM เริ่มเมื่อเริ่ม project และจบเมื่อเลิกใช้ software',
      'Baseline แก้ได้ผ่าน formal change control เท่านั้น',
      'Baseline ไม่เกี่ยวข้องกับ version ของ SCI',
      'SCI ต้องมี name, description และ version',
    ],
    answer: 2,
    explain: 'baseline ประกอบด้วย SCI version ที่ approved แล้ว และใช้ versioning เพื่อย้อนกลับได้',
    past: true,
  },
  {
    q: 'หน่วยวัด Reliability คืออะไร',
    choices: ['MTTC', 'MTBF', 'DRE', 'KLOC'],
    answer: 1,
    explain: 'MTBF = MTTF + MTTR',
    past: true,
  },
  {
    q: 'QA ต่างจาก QC อย่างไร',
    choices: [
      'QA หา defect ใน product ที่เสร็จแล้ว (reactive)',
      'QA ป้องกัน defect โดยเน้น process (proactive)',
      'QC เน้น process',
      'ไม่ต่างกัน',
    ],
    answer: 1,
    past: true,
  },
  {
    q: '"Integrity, Usability, Maintainability (-ility ต่าง ๆ) เป็น indirect measure"',
    choices: ['ถูก', 'ผิด'],
    answer: 0,
    past: true,
  },
  {
    q: 'ข้อใดถูกเกี่ยวกับ review meeting ของ FTR',
    choices: ['ควรมี 10 คนขึ้นไป', 'ประชุมไม่เกิน 2 ชั่วโมง และแก้ปัญหาให้จบในห้อง', 'review the product, not the producer และ raise issues ไม่ต้อง resolve', 'ไม่ต้องเตรียมตัวก่อน'],
    answer: 2,
    explain: '3–5 คน · เตรียม ≤ 2 ชม./คน · ประชุม < 2 ชม.',
  },
])
