import { makeSet } from '../quiz/mc'

export const security = makeSet('security', 'บท 14 · Design for Security', 'Design for Security', [
  {
    q: 'OAuth 2.0 ใช้สำหรับ authentication หรือ authorization',
    choices: ['Authentication', 'Authorization', 'ทั้งสองอย่างเท่ากัน', 'Encryption'],
    answer: 1,
    explain: 'OAuth 2.0 = authorization framework · OIDC เพิ่ม identity layer (ID token) สำหรับ authentication',
    past: true,
  },
  {
    q: '"OWASP แนะนำให้ใช้ Argon2 (Argon2id) ในการ hash password"',
    choices: ['ถูก', 'ผิด'],
    answer: 0,
    past: true,
  },
  {
    q: '"Password ไม่ควรยาวเกิน 8 ตัวอักษร เพราะผู้ใช้จะลืม"',
    choices: ['ถูก', 'ผิด'],
    answer: 1,
    explain: 'ผิด — ควรยาวอย่างน้อย 12 ตัว แต่ไม่ยาวเกินไปเพราะเสี่ยง DoS ต่อ server',
    past: true,
  },
  {
    q: '"ถ้าทำ whitelist ได้ให้ทำก่อน ถ้าทำไม่ได้ค่อยทำ blacklist"',
    choices: ['ถูก', 'ผิด'],
    answer: 0,
    past: true,
  },
  {
    q: 'cookie option ใดทำให้ JavaScript อ่าน cookie ไม่ได้',
    choices: ['Secure', 'HttpOnly', 'SameSite', 'Domain'],
    answer: 1,
    explain: 'Secure = ส่งผ่าน HTTPS เท่านั้น · HttpOnly = JS อ่านไม่ได้ · SameSite = จำกัด cross-site',
    past: true,
  },
  {
    q: 'แฮกเกอร์ส่งลิงก์ที่มี script ฝังใน URL ให้เหยื่อทาง SMS เป็นการโจมตีแบบใด',
    choices: ['Stored XSS', 'Reflected XSS', 'SQL injection', 'SSRF'],
    answer: 1,
    past: true,
  },
  {
    q: 'การ escape/encode output ก่อนแสดงผลเป็น HTML ใช้ป้องกันอะไรเป็นหลัก',
    choices: ['CSRF', 'XSS', 'SSRF', 'Brute force'],
    answer: 1,
    past: true,
  },
  {
    q: 'ส่ง query <code>?role=user&amp;role=admin</code> เพื่อให้แต่ละชั้นของระบบตีความค่าต่างกัน เรียกว่าอะไร',
    choices: ['HTTP Parameter Pollution', 'Session fixation', 'Clickjacking', 'Path traversal'],
    answer: 0,
    past: true,
  },
  {
    q: 'ข้อใด<strong>ถูก</strong>เกี่ยวกับ JWT',
    choices: [
      'payload ถูกเข้ารหัส อ่านไม่ได้',
      'payload เป็น Base64Url-encoded อ่านได้ แต่แก้แล้ว signature ไม่ตรง',
      'logout แล้ว token หมดอายุทันทีเสมอ',
      'ใช้ JWT แล้วไม่ต้องตรวจ authorization',
    ],
    answer: 1,
  },
  {
    q: 'API รับ URL จากผู้ใช้เพื่อไปดึงไฟล์ แต่ถูกพาไป internal service ด้วย redirect คือช่องโหว่ใด',
    choices: ['XSS', 'CSRF', 'SSRF', 'CORS'],
    answer: 2,
    explain: 'SSRF = server ส่ง request ไปปลายทางที่ไม่ควร → จำกัด scheme/destination, ตรวจทุก redirect, ปิด egress',
  },
  {
    q: 'authorization service timeout ระบบควรทำอย่างไร',
    choices: ['อนุญาตไปก่อนเพื่อ availability (fail open)', 'ปฏิเสธ operation ที่ต้องตรวจสิทธิ์ (fail closed)', 'แสดง stack trace ให้ผู้ใช้', 'ปิดระบบทั้งหมด'],
    answer: 1,
    explain: 'A10 Mishandling of Exceptional Conditions — fail closed พร้อม log/alert และแผน recovery',
  },
  {
    q: 'ข้อใดเป็น "สิ่งที่คุณมี" (possession factor) ใน MFA',
    choices: ['PIN', 'OTP token / SMS', 'Fingerprint', 'Password'],
    answer: 1,
  },
])
