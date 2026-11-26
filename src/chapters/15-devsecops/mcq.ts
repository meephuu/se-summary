import { makeSet } from '../quiz/mc'

export const devsecops = makeSet('devsecops', 'บท 15 · DevOps, CI/CD, DevSecOps', 'DevSecOps', [
  {
    q: 'ตัว <strong>S</strong> ใน CALMS ย่อมาจากอะไร',
    choices: ['Security', 'Scalability', 'Sharing', 'Stability'],
    answer: 2,
    explain: 'Culture, Automation, Lean, Measurement, Sharing',
    past: true,
  },
  {
    q: 'ไฟล์ workflow ของ GitHub Actions ต้องอยู่ในโฟลเดอร์ใด',
    choices: ['.github/actions', '.github/workflows', '.ci/', 'workflows/'],
    answer: 1,
    past: true,
  },
  {
    q: 'เว็บที่รวบรวม GitHub Actions สำเร็จรูปให้เรียกใช้ด้วย <code>uses:</code> คือ',
    choices: ['Docker Hub', 'GitHub Marketplace', 'npm registry', 'GitHub Pages'],
    answer: 1,
    past: true,
  },
  {
    q: 'กระบวนการที่ artifact พร้อม deploy เสมอ แต่ต้องมีคนกดอนุมัติก่อนขึ้น production คือ',
    choices: ['Continuous Integration', 'Continuous Delivery', 'Continuous Deployment', 'Continuous Monitoring'],
    answer: 1,
    explain: 'Continuous Deployment = deploy อัตโนมัติไม่ต้องรออนุมัติ · CI ยังไม่ deploy',
    past: true,
  },
  {
    q: '"CI คือการปล่อย code ออกไปให้ผู้ใช้ (release code out)"',
    choices: ['ถูก', 'ผิด'],
    answer: 1,
    explain: 'ผิด — CI คือรวมโค้ดบ่อย ๆ และ build/test อัตโนมัติ · การเตรียมปล่อยคือ Delivery',
    past: true,
  },
  {
    q: 'Jenkins คืออะไร',
    choices: ['Container runtime', 'Automation server สำหรับ CI/CD', 'Monitoring dashboard', 'Version control system'],
    answer: 1,
    past: true,
  },
  {
    q: 'ข้อใด<strong>ไม่ใช่</strong>ประโยชน์ของ CI/CD',
    choices: ['เจอ bug เร็วขึ้น', 'deploy บ่อยและเสี่ยงน้อยลงต่อครั้ง', 'รับประกันว่าระบบไม่มีช่องโหว่ความปลอดภัย', 'feedback loop สั้นลง'],
    answer: 2,
    past: true,
  },
  {
    q: 'เครื่องมือใดตรวจ "แอปที่รันอยู่จากภายนอก"',
    choices: ['SAST', 'SCA', 'DAST', 'SBOM'],
    answer: 2,
    explain: 'SAST ตรวจ source code ไม่ต้องรัน · SCA ตรวจ dependency · DAST ยิงแอปที่รันอยู่ เช่น OWASP ZAP',
  },
  {
    q: 'เจอว่ามีคน commit credential ที่ยังใช้ได้ ควรทำอย่างไร',
    choices: ['ลบไฟล์ใน commit ถัดไปก็พอ', 'block merge และ revoke/rotate credential ทันที', 'ตั้งเป็น false positive', 'รอรอบ audit ปลายปี'],
    answer: 1,
  },
  {
    q: 'การให้ job B รอ job A ทำเสร็จก่อนใน GitHub Actions ใช้ keyword ใด',
    choices: ['after:', 'needs:', 'depends_on:', 'wait:'],
    answer: 1,
  },
])
