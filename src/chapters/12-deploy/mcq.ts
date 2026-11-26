import { makeSet } from '../quiz/mc'

export const deploy = makeSet('deploy', 'บท 12 · Deploy & Docker', 'Deploy & Operate', [
  {
    q: 'ผลลัพธ์ด้านล่างได้จากคำสั่งใด<pre>CONTAINER ID   IMAGE              PORTS                     NAMES\n11a61cf42bc5   users_service_db   0.0.0.0:7002-&gt;3306/tcp   db2</pre>',
    choices: ['docker images', 'docker ps', 'docker build', 'docker scout'],
    answer: 1,
    explain: '<code>docker ps</code> หรือ <code>docker container ls</code> แสดง container ที่รันอยู่',
    past: true,
  },
  {
    q: '<code>docker scout</code> ใช้ทำอะไร',
    choices: ['สร้าง image', 'วิเคราะห์ช่องโหว่ใน image และ policy compliance', 'รัน container หลายตัว', 'ดู log ของ container'],
    answer: 1,
    explain: 'วิเคราะห์ image vulnerabilities, ประเมิน policy compliance, แชร์ผลกับทีม (CVSS 9.0–10 = Critical)',
    past: true,
  },
  {
    q: 'ข้อใด<strong>ถูก</strong>',
    choices: [
      'Container มี guest OS ของตัวเองเหมือน VM',
      'VM เป็น abstraction ของ application layer',
      'Container ใช้ host OS kernel ร่วมกัน จึงเบาและเริ่มเร็ว',
      'docker run ใช้สร้าง image',
    ],
    answer: 2,
  },
  {
    q: 'ไฟล์ที่ควรวาง (เปลี่ยนแปลงน้อย) ไว้ส่วนบนของ Dockerfile เพื่อใช้ cache ได้บ่อย ๆ — ข้อความนี้',
    choices: ['ถูก', 'ผิด'],
    answer: 0,
    past: true,
  },
  {
    q: 'ข้อมูล database ใน container ควรเก็บด้วยอะไรให้ไม่หายเมื่อลบ container',
    choices: ['tmpfs', 'Named volume', 'Container layer', 'ENV'],
    answer: 1,
  },
  {
    q: 'การใส่ <code>ENV DB_PASSWORD=s3cret</code> ใน Dockerfile มีปัญหาอะไร',
    choices: ['build ไม่ผ่าน', 'คนที่มี image เห็นได้ด้วย docker history / inspect', 'container รันช้า', 'ไม่มีปัญหา'],
    answer: 1,
    explain: 'ให้ inject ตอน runtime เช่น <code>docker run --env-file prod.env</code> หรือใช้ secret manager',
  },
  {
    q: 'ข้อใดคือ SLA',
    choices: ['ตัวชี้วัด latency ที่วัดได้จริง', 'เป้าหมาย availability ภายในทีม', 'สัญญากับลูกค้าที่มีบทลงโทษ', 'เวลาที่ยอมให้ระบบล่ม'],
    answer: 2,
    explain: 'SLI = วัดจริง · SLO = เป้าภายใน · SLA = สัญญา (ตั้งต่ำกว่า SLO) · error budget = 100% − SLO',
  },
  {
    q: 'Strategy ใดเป็น default ของ Kubernetes และไม่มี downtime',
    choices: ['Recreate', 'Rolling', 'Blue-Green', 'Big-bang'],
    answer: 1,
  },
  {
    q: 'Kubernetes probe ใดที่ถ้าไม่ผ่านจะ "หยุดส่ง traffic" ให้ container แต่ไม่ restart',
    choices: ['liveness', 'readiness', 'startup', 'healthcheck ของ compose'],
    answer: 1,
  },
  {
    q: '"ยอมเสียข้อมูลย้อนหลังได้ไม่เกิน 15 นาที" คือค่าอะไร',
    choices: ['RTO', 'RPO', 'MTTR', 'SLO'],
    answer: 1,
    explain: 'RPO นับจาก backup ล่าสุดถึงเกิดเหตุ · RTO นับจากเกิดเหตุถึงระบบกลับมา',
  },
])
