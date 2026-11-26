import { makeSet } from '../quiz/mc'

export const design = makeSet('design', 'บท 8 · Software Design + Bad Smell', 'Software Design', [
  {
    q: 'Cohesion แบบใด<strong>ดีที่สุด</strong>',
    choices: ['Coincidental', 'Temporal', 'Communicational', 'Functional'],
    answer: 3,
    explain: 'Functional = module ทำหน้าที่เดียว เข้าใจง่าย reuse ได้ · Coincidental แย่สุด',
  },
  {
    q: 'หลาย module อ่าน/เขียนตัวแปร global ชุดเดียวกัน เป็น coupling แบบใด',
    choices: ['Data coupling', 'Stamp coupling', 'Common coupling', 'Control coupling'],
    answer: 2,
    explain: 'Common coupling — แก้ global ที่เดียวกระทบทุก module ที่ใช้ (side effect) แก้โดยส่งเป็น parameter',
  },
  {
    q: 'ส่ง object Customer ทั้งก้อนเข้า function ที่ใช้แค่ <code>customer.email</code> เป็น coupling แบบใด',
    choices: ['Content', 'Stamp', 'Data', 'Common'],
    answer: 1,
    explain: 'Stamp coupling = ส่ง data structure ทั้งก้อนแต่ใช้บาง field → แก้โดยส่งเฉพาะค่าที่ใช้ (data coupling)',
  },
  {
    q: 'ใครต้องรับประกันว่า <strong>postcondition</strong> เป็นจริงหลังเรียก operation',
    choices: ['Class user', 'Class implementor', 'Database', 'Tester'],
    answer: 1,
    explain: 'precondition = หน้าที่ class user · postcondition = หน้าที่ implementor/extender · invariant = จริงเสมอทุก instance',
  },
  {
    q: 'ข้อใด<strong>ไม่ใช่</strong>องค์ประกอบ 4 อย่างของ design pattern (GoF)',
    choices: ['Name', 'Problem', 'Source code', 'Consequences'],
    answer: 2,
    explain: '4 องค์ประกอบ: Name, Problem, Solution (generic template), Consequences — ไม่ใช่โค้ดสำเร็จรูป',
  },
  {
    q: 'ข้อใด<strong>ถูก</strong>เกี่ยวกับ refactoring',
    choices: [
      'refactor แล้วต้องเปลี่ยนพฤติกรรมของโปรแกรมด้วย',
      'refactor bad smell แล้วจะไม่มีปัญหาตามมาแน่นอน',
      'ถ้าโค้ดมี smell แต่ไม่ก่อปัญหา อาจไม่จำเป็นต้อง refactor',
      'ควร refactor ทีเดียวทั้งระบบแล้วค่อย test ตอนท้าย',
    ],
    answer: 2,
    explain: 'bad smell เป็นแค่สัญญาณ · การแก้ smell หนึ่งอาจทำให้เกิด smell ใหม่ · ต้องทำทีละขั้น compile + test ทุกครั้ง',
    past: true,
  },
  {
    q: 'ตามหนังสือ Fowler bad smell อันดับ 1 คืออะไร',
    choices: ['Long method', 'Duplicated code', 'Large class', 'Comments'],
    answer: 1,
    explain: 'Duplicated code แก้ด้วย Extract Method',
    past: true,
  },
  {
    q: 'Long Parameter List แก้ด้วย refactoring ใด',
    choices: ['Move Method', 'Replace Parameter with Method', 'Extract Subclass', 'Inline Class'],
    answer: 1,
    explain: 'ให้ method คำนวณค่าเองแทนการส่งเข้ามา หรือใช้ Introduce Parameter Object',
    past: true,
  },
  {
    q: 'class หนึ่งแทบทุก method แค่ส่งต่อ (delegate) ไปให้อีก class ทำ เป็น smell อะไร',
    choices: ['Middle Man', 'Feature Envy', 'Data Clumps', 'Lazy Class'],
    answer: 0,
    explain: 'Middle Man → Remove Middle Man / Inline Method ให้ client เรียกตัวจริงตรง ๆ',
  },
])
