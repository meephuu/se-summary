import { makeSet } from '../quiz/mc'

export const ui = makeSet('ui', 'บท 10 · UI Design', 'UI Design', [
  {
    q: 'การลากกล่องและปรับขนาด object ใน Figma เป็น navigation control แบบใด',
    choices: ['Command language', 'Natural language', 'Menu', 'Direct manipulation'],
    answer: 3,
    explain: 'Direct manipulation = กระทำกับ object ตรง ๆ เช่น drag and drop, resize',
    past: true,
  },
  {
    q: '"จาก main menu ถึงข้อมูลที่ต้องการได้ภายใน 3 คลิก" เป็นหลักการใด',
    choices: ['Consistency', 'Content awareness', 'Minimal user effort', 'Aesthetics'],
    answer: 2,
  },
  {
    q: 'หน้าจอสำหรับผู้ใช้มือใหม่ควรมี information density ประมาณเท่าใด',
    choices: ['น้อยกว่า 50%', 'มากกว่า 50%', '100%', 'ไม่มีผล'],
    answer: 0,
    explain: 'novice < 50% · expert > 50%',
  },
  {
    q: 'ข้อความประเภทใดที่ควรใช้<strong>น้อยมากหรือไม่ใช้เลย</strong>',
    choices: ['Error message', 'Confirmation message', 'Acknowledgment message', 'Help message'],
    answer: 2,
    explain: 'acknowledgment ทำให้ต้องคลิกเกิน · ดีกว่าคือแสดงผลบนจอเลย เช่น list อัปเดตให้เห็น',
  },
  {
    q: 'Windows Navigation Diagram (WND) ใช้ในขั้นใดของ UI design process',
    choices: ['Use scenario development', 'Interface structure design', 'Interface standards design', 'Interface evaluation'],
    answer: 1,
    explain: 'WND คล้าย behavioral state machine แสดงทุกหน้าจอและการย้ายหน้า',
  },
  {
    q: 'การให้ผู้ใช้ทดลองใช้ prototype ทีละคน โดยมีคนในทีมนั่งจดว่าผู้ใช้งงตรงไหน คือ evaluation แบบใด',
    choices: ['Heuristic', 'Walkthrough', 'Interactive', 'Formal usability testing'],
    answer: 2,
    explain: 'Interactive evaluation (ใช้กับ storyboard / windows layout diagram ไม่ได้) · formal usability ทำใน lab ผู้ใช้ทำเองไม่มีคนช่วย',
  },
  {
    q: 'ใบแจ้งหนี้บัตรเครดิตที่มีส่วนให้ตัดส่งคืนพร้อมชำระเงิน เป็น output แบบใด',
    choices: ['Detail report', 'Summary report', 'Turnaround document', 'Graph'],
    answer: 2,
  },
  {
    q: 'ข้อใดเป็น real use case (ไม่ใช่ essential use case)',
    choices: ['"ต้องการเพิ่มลูกค้า"', '"คลิกปุ่ม Add Client บน Main Menu"', '"ระบบบันทึกข้อมูลลูกค้า"', '"ผู้ใช้ค้นหาข้อมูล"'],
    answer: 1,
    explain: 'real use case = implementation dependent ระบุส่วน UI จริง',
  },
])
