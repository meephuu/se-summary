import { makeSet } from '../quiz/mc'

export const maintenance = makeSet('maintenance', 'บท 16 · Software Maintenance', 'Software Maintenance', [
  {
    q: 'Maintenance type ใดใช้เวลามากที่สุด (ประมาณ 50%)',
    choices: ['Corrective', 'Adaptive', 'Perfective', 'Preventive'],
    answer: 2,
  },
  {
    q: 'ข้อใด<strong>ไม่ใช่</strong> software maintenance',
    choices: ['แก้ bug ที่ผู้ใช้แจ้ง', 'ปรับให้รองรับ OS ใหม่', 'เขียน requirement ของระบบใหม่ที่ยังไม่เคยมี', 'refactor โค้ดเดิม'],
    answer: 2,
    past: true,
  },
  {
    q: 'Corrective และ Adaptive จัดเป็นแบบใด',
    choices: ['Proactive', 'Reactive', 'Preventive', 'Evolution'],
    answer: 1,
    explain: 'Reactive = แก้หลังเกิดเหตุ (Corrective, Adaptive) · Proactive = ทำล่วงหน้า (Perfective, Preventive)',
  },
  {
    q: 'ใน staged model ระบบเข้าสู่ช่วง Servicing เมื่อใด',
    choices: ['First running version', 'Loss of evolvability', 'Servicing discontinued', 'Switchoff'],
    answer: 1,
  },
])
