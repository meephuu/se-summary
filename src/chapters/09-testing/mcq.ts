import { makeSet } from '../quiz/mc'

export const testing = makeSet('testing', 'บท 9 · Software Testing', 'Software Testing', [
  {
    q: 'การทดสอบแบบใดมุ่ง<strong>ทดสอบฟังก์ชันการทำงาน</strong>ตาม requirement โดยไม่ดูโค้ดข้างใน',
    choices: ['White-box', 'Black-box', 'Basis path testing', 'Statement coverage'],
    answer: 1,
    explain: 'Black-box = functional testing · White-box สนใจการทำงานข้างใน (control structure)',
    past: true,
  },
  {
    q: 'ข้อใด<strong>ถูก</strong>เกี่ยวกับ black-box testing',
    choices: [
      'ใช้แทน white-box testing ได้ทั้งหมด',
      'หา incorrect หรือ missing functions ได้',
      'ออกแบบ test จาก control flow graph',
      'ต้องรู้โครงสร้างโค้ดก่อนเสมอ',
    ],
    answer: 1,
    explain: 'black-box เป็น complementary approach ไม่ใช่ทางเลือกแทน white-box',
  },
  {
    q: 'ความเข้าใจผิดของ developer จนเขียนเงื่อนไขกลับด้าน เรียกว่าอะไร และผลที่อยู่ในโค้ดเรียกว่าอะไร',
    choices: ['Fault / Error', 'Error / Fault (defect, bug)', 'Bug / Failure', 'Defect / Mistake'],
    answer: 1,
    explain: 'Error (mistake) = ที่คน · Fault/Defect/Bug = สิ่งที่ปรากฏในโค้ดหรือเอกสาร',
    past: true,
  },
  {
    q: 'ข้อใดถูกต้อง',
    choices: [
      'Statement coverage 100% ⇒ Branch coverage 100%',
      'Branch coverage 100% ⇒ Statement coverage 100%',
      'Path coverage ง่ายกว่า statement coverage',
      'Cyclomatic complexity คือ upper bound ของจำนวน independent path',
    ],
    answer: 1,
    explain: 'ผ่านทุก branch แปลว่าผ่านทุก statement แต่กลับกันไม่จริง · C เป็น lower bound',
  },
  {
    q: 'CFG มี 11 edges และ 9 nodes จำนวน independent paths ขั้นต่ำคือเท่าใด',
    choices: ['2', '3', '4', '20'],
    answer: 2,
    explain: 'C = E − N + 2 = 11 − 9 + 2 = 4',
  },
  {
    q: 'การรวมทุก module เข้าด้วยกันทีเดียวแล้วค่อยทดสอบ เรียกว่าอะไร',
    choices: ['Top-down (incremental)', 'Bottom-up (incremental)', 'Sandwich', 'Big-bang (non-incremental)'],
    answer: 3,
    explain: 'Big-bang = non-incremental ถ้าผิดจะหาไม่เจอว่าผิดตรงไหน',
    past: true,
  },
  {
    q: 'ฟังก์ชันที่กำลังเทสต้องเรียก <code>isTriangle()</code> แต่ฟังก์ชันนั้นยังไม่ได้เขียน/ยังไม่ได้เทส ต้องใช้อะไรแทน',
    choices: ['Driver', 'Stub', 'Mock user', 'Oracle'],
    answer: 1,
    explain: 'Stub แทน module ย่อย<strong>ที่ถูกเรียก</strong> (อยู่ใต้) · Driver อยู่เหนือ คอยเรียก module ที่เทส',
    past: true,
  },
  {
    q: 'Top-down integration ต้องสร้างอะไร',
    choices: ['Driver', 'Stub', 'ทั้ง driver และ stub เสมอ', 'ไม่ต้องสร้างอะไร'],
    answer: 1,
    explain: 'Top-down → stub · Bottom-up → driver',
  },
  {
    q: 'System testing เริ่มทำหลังจากอะไร',
    choices: ['Unit testing', 'Integration testing', 'Acceptance testing', 'Coding'],
    answer: 1,
    explain: 'system test เริ่มหลัง integration testing และจบเมื่อยืนยัน capabilities ได้และพร้อม acceptance',
    past: true,
  },
  {
    q: 'Beta test ต่างจาก alpha test อย่างไร',
    choices: [
      'Beta ทำที่ developer site โดยมี developer อยู่ด้วย',
      'Beta ทำที่ customer site โดยปกติ developer ไม่อยู่',
      'Beta ทำก่อน unit test',
      'Beta คือ regression test',
    ],
    answer: 1,
    explain: 'Alpha = developer site (dev อยู่ด้วย) · Beta = customer site, user รายงานปัญหากลับมา',
  },
  {
    q: '"Are we building the right product?" คือ',
    choices: ['Verification', 'Validation', 'Debugging', 'Regression'],
    answer: 1,
    explain: 'Validation = ตรง customer requirement · Verification = building the product right (implement ถูก)',
  },
  {
    q: 'จุดประสงค์หลักของการทำ test คือ',
    choices: ['พิสูจน์ว่าโปรแกรมไม่มี defect', 'หา error ให้ได้มากที่สุดในเวลาน้อยที่สุด', 'ให้ test ผ่านทุกเคส', 'วัด performance'],
    answer: 1,
    explain: 'testing แสดงได้ว่ามี error แต่พิสูจน์ไม่ได้ว่าไม่มี',
    past: true,
  },
])
