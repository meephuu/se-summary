import { makeSet } from '../quiz/mc'

/** Mixed multiple-choice questions from every chapter for the Mock Exam page. */
export const mock = makeSet('mock', 'Mock · ข้อสอบจำลอง', 'ช้อยส์รวมทุกบท', [
  {
    q: '[บท 8] ต้องการให้เพิ่มวิธีคำนวณส่วนลดแบบใหม่ได้โดยไม่ต้องแก้ class เดิม ควรใช้ pattern ใด',
    choices: ['Singleton', 'Strategy', 'DAO', 'Abstract Factory'],
    answer: 1,
    explain: 'Strategy แยกอัลกอริทึมไว้หลัง interface เดียวกัน → extensibility · Singleton ใช้เพื่อ integrity (มี instance เดียว)',
  },
  {
    q: '[บท 8] Bad smell ที่ Fowler จัดเป็นอันดับ 1 และแก้ด้วย Extract Method คือข้อใด',
    choices: ['Feature envy', 'Large class', 'Duplicated code', 'Middle man'],
    answer: 2,
    past: true,
  },
  {
    q: '[บท 9] ใน V-model ขั้น Detailed design จับคู่กับการทดสอบระดับใด',
    choices: ['Acceptance testing', 'System testing', 'Integration testing', 'Unit testing'],
    answer: 3,
    explain: 'Requirements spec ↔ System · Preliminary design ↔ Integration · Detailed design ↔ Unit',
  },
  {
    q: '[บท 9] Control flow graph มี 11 edges และ 9 nodes มี cyclomatic complexity เท่าใด',
    choices: ['2', '3', '4', '20'],
    answer: 2,
    explain: 'C = E − N + 2 = 11 − 9 + 2 = 4 → ต้องมี test case อย่างน้อย 4 เคส',
    past: true,
  },
  {
    q: '[บท 9] Top-down integration ต้องสร้างอะไรแทน module ระดับล่างที่ยังไม่ได้รวม',
    choices: ['Driver', 'Stub', 'Mock database', 'Test harness ของ client'],
    answer: 1,
    explain: 'Top-down → stub (แทน module ที่ถูกเรียก) · Bottom-up → driver (แทน module ที่เป็นผู้เรียก)',
    past: true,
  },
  {
    q: '[บท 10] บิลค่าไฟที่มีส่วนให้ตัดแล้วส่งกลับมาพร้อมการชำระเงิน เป็น output ประเภทใด',
    choices: ['Detail report', 'Summary report', 'Turnaround document', 'Graph'],
    answer: 2,
    explain: 'Turnaround document = output ที่วนกลับมาเป็น input ของระบบ',
  },
  {
    q: '[บท 10] Input validation แบบใดแพงที่สุดและควรทำเป็นลำดับสุดท้าย',
    choices: ['Completeness', 'Format', 'Check digit', 'Database'],
    answer: 3,
  },
  {
    q: '[บท 12] คำสั่ง <code>docker run</code> เทียบเท่ากับคำสั่งใดรวมกัน',
    choices: ['docker build + docker start', 'docker create + docker start', 'docker pull + docker build', 'docker compose up + docker ps'],
    answer: 1,
    past: true,
  },
  {
    q: '[บท 12] Deployment strategy ใด rollback ได้ทันทีโดยสลับ router แต่ต้นทุนสูงเพราะต้องมี 2 ชุด',
    choices: ['Recreate', 'Rolling', 'Blue-Green', 'Canary'],
    answer: 2,
  },
  {
    q: '[บท 12] Kubernetes probe ใดที่ถ้า fail แล้ว container จะถูก restart',
    choices: ['Readiness probe', 'Liveness probe', 'Startup probe เท่านั้น', 'Health probe ของ load balancer'],
    answer: 1,
    explain: 'Liveness fail = แอปค้าง → restart · Readiness fail = ยังไม่พร้อม → หยุดส่ง traffic แต่ไม่ restart',
  },
  {
    q: '[บท 13] ข้อใดเป็น NFR ที่<strong>วัดได้</strong>',
    choices: [
      'ระบบต้องเร็วและใช้งานง่าย',
      'ระบบต้องรองรับผู้ใช้จำนวนมาก',
      'เมื่อมีผู้ใช้พร้อมกัน 500 คน เวลาตอบของ GET /items ไม่เกิน 300 ms ที่ p95',
      'ระบบต้องไม่ล่มบ่อย',
    ],
    answer: 2,
    explain: 'NFR ที่ดีต้องมี เงื่อนไข + สิ่งที่วัด + เกณฑ์',
  },
  {
    q: '[บท 14] การโจมตีที่ทำให้ browser ของเหยื่อส่ง request ที่ผู้ใช้ไม่ได้ตั้งใจไปยังเว็บที่ login อยู่ โดยแนบ cookie ไปอัตโนมัติ คือข้อใด',
    choices: ['XSS', 'CSRF', 'SSRF', 'SQL injection'],
    answer: 1,
    explain: 'CSRF → ป้องกันด้วย CSRF token, ตรวจ Origin, cookie SameSite',
  },
  {
    q: '[บท 14] บริการตรวจสิทธิ์ (authorization service) timeout ระบบควรทำอย่างไร',
    choices: ['อนุญาตไปก่อน (fail open)', 'ปฏิเสธคำขอ (fail closed)', 'แสดง stack trace ให้ผู้ใช้', 'retry ไปเรื่อย ๆ จนกว่าจะตอบ'],
    answer: 1,
    explain: 'A10 Mishandling of Exceptional Conditions — ต้อง fail closed และไม่เปิดเผยรายละเอียดภายใน',
  },
  {
    q: '[บท 14] ข้อใดคือ library สำหรับ authorization (รองรับ ACL, RBAC, ABAC)',
    choices: ['OAuth 2.0', 'OpenID Connect', 'SSO', 'Casbin'],
    answer: 3,
    past: true,
  },
  {
    q: '[บท 15] เครื่องมือที่ตรวจว่า dependency ที่ใช้อยู่ (รวม transitive) มี CVE หรือไม่ คือ security check ประเภทใด',
    choices: ['SAST', 'SCA', 'DAST', 'IaC scan'],
    answer: 1,
  },
  {
    q: '[บท 15] ตัว L ใน CALMS ย่อมาจากอะไร',
    choices: ['Logging', 'Lean', 'Load balancing', 'Leadership'],
    answer: 1,
    explain: 'Culture · Automation · Lean (change เล็ก ตอบสนองเร็ว) · Measurement · Sharing',
  },
  {
    q: '[บท 18] ข้อใดอธิบาย QA ได้ถูกต้อง',
    choices: ['เน้น product และ reactive', 'เน้น process และ proactive', 'เน้น product และ proactive', 'เน้นการ debug โค้ด'],
    answer: 1,
    explain: 'QA = process ป้องกัน defect (ล้อมคอกก่อนวัวหาย) · QC = product หาและแก้ defect',
  },
  {
    q: '[บท 19] ISO/IEC 29110 ออกแบบมาสำหรับ Very Small Entities ที่มีคนไม่เกินกี่คน',
    choices: ['10', '25', '50', '100'],
    answer: 1,
  },
])
