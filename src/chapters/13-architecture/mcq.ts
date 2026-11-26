import { makeSet } from '../quiz/mc'

export const architecture = makeSet('architecture', 'บท 13 · Architecture & NFRs', 'Software Architecture', [
  {
    q: 'ถ้าเปลี่ยนจาก monolithic ไปเป็น microservices สิ่งใด<strong>ไม่ควรเปลี่ยน</strong>',
    choices: ['วิธี deploy', 'ขอบเขตการเป็นเจ้าของข้อมูล', 'Functional requirements (สิ่งที่ระบบทำให้ผู้ใช้)', 'การสื่อสารระหว่างส่วน (function call → network)'],
    answer: 2,
    explain: 'เปลี่ยนแค่โครงสร้าง (architecture) ระบบยังต้องทำหน้าที่เดิม',
    past: true,
  },
  {
    q: 'Requirement "ปุ่มเปลี่ยนสีภายใน 1 วินาที" แก้แค่ CSS ไฟล์เดียว จัดเป็นอะไร',
    choices: ['FR และ ASR', 'NFR แต่ไม่ใช่ ASR', 'ASR เพราะเป็น NFR', 'Architectural style'],
    answer: 1,
    explain: 'ASR ต้องกระทบหลายส่วนและแก้ทีหลังยาก — NFR บางข้อไม่ใช่ ASR, FR บางข้อเป็น ASR ได้',
  },
  {
    q: 'ระบบที่แยกเป็นหลาย service คุยผ่าน network แต่ทุก service ต้อง deploy พร้อมกันเสมอ เรียกว่า',
    choices: ['Microservices', 'Modular monolith', 'Distributed monolith', 'Serverless'],
    answer: 2,
  },
  {
    q: 'HTTP method ใดเป็น idempotent ตามนิยามโปรโตคอล',
    choices: ['POST เท่านั้น', 'PUT และ DELETE', 'POST และ PATCH', 'ไม่มีเลย'],
    answer: 1,
    explain: 'POST ต้องใช้ idempotency key ถึงจะ retry ได้ปลอดภัย',
  },
  {
    q: 'ผู้ใช้รอได้ 3 วินาที order service ควรตั้ง timeout ตอนเรียก catalog อย่างไร',
    choices: ['ยาวกว่า 3 วินาที', 'สั้นกว่าเวลาที่ผู้เรียกรอได้ และส่งเวลาที่เหลือต่อไป', 'ไม่ต้องตั้ง', 'retry ทันทีไม่จำกัด'],
    answer: 1,
    explain: 'deadline propagation เช่น ผู้ใช้ 3 s → order 2.5 s → catalog 1.5 s',
  },
  {
    q: 'Client-server architecture scale ได้อย่างไร',
    choices: ['ยากมาก ต้องเปลี่ยนเครื่องใหม่ทั้งหมด', 'ง่าย เพิ่ม server ได้ทีละเครื่อง (incremental cost)', 'scale ไม่ได้', 'scale ได้เฉพาะ client'],
    answer: 1,
    past: true,
  },
  {
    q: 'Google App Engine / Heroku เป็น cloud service model แบบใด',
    choices: ['SaaS', 'PaaS', 'IaaS', 'On-premise'],
    answer: 1,
    explain: 'SaaS = Gmail, Salesforce · PaaS = App Engine, Heroku · IaaS = EC2, Compute Engine',
    past: true,
  },
  {
    q: 'องค์กรใช้ private cloud แต่ใช้ public cloud ช่วยเก็บข้อมูลหรือ load balancing เป็น deployment model แบบใด',
    choices: ['Private', 'Public', 'Hybrid', 'Community'],
    answer: 2,
    past: true,
  },
])
