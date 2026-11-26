# HANDOFF – SE Final (สรุป + โจทย์)

อ่านไฟล์นี้ก่อนทำงานต่อในเซสชันใหม่ (สำหรับ Claude และเจ้าของโปรเจกต์) · อัปเดตทุกครั้งที่แก้บท

## สถานะบท

| # | id | บท | คะแนน | ข้อเขียน/วาด | ช้อยส์ | Diagram | สถานะ |
|---|---|---|---|---|---|---|---|
| ★ | `overview` | ภาพรวม + คะแนนรวม | – | – | – | – | ✅ |
| M | `mock` | Mock Exam (ข้อสอบจำลองรวมทุกบท, เต็ม 60) | ตามสัดส่วน | 21 | 18 | class diagram, CFG, module tree, WND | ✅ |
| 8 | `design` | Software Design + Bad Smell | 3% + 1% | 8 | 9 | component diagram | ✅ |
| 9 | `testing` | Software Testing | 4% | 7 | 12 | CFG | ✅ |
| 10 | `ui` | UI Design | 3% | 4 | 8 | WND, form layout | ✅ |
| 12 | `deploy` | Deploy & Docker | 12+14+15 รวม 8% | 6 | 10 | – | ✅ |
| 13 | `architecture` | Architecture & NFRs | 3% | 5 | 8 | deployment diagram ×2 | ✅ |
| 14 | `security` | Design for Security | 12+14+15 รวม 8% | 7 | 12 | threat model / trust boundary | ✅ |
| 15 | `devsecops` | DevOps, CI/CD, DevSecOps | 12+14+15 รวม 8% | 5 | 10 | – | ✅ |
| 16 | `maintenance` | Software Maintenance | 1% | 2 | 4 | – | ✅ |
| 17 | `scm-sqa` | SCM + SQA (บท 18) | 1% | 3 | 5 | – | ✅ |
| 19 | `standards` | Software Standards | 1% | 1 | 4 | – | ✅ |
| | | **รวม** | | **69** | **100** | | 169 ข้อ (รวม Mock) |

สัญลักษณ์: ⬜ ยังไม่ทำ · 🟨 กำลังทำ · ✅ เสร็จ

## ตั้งค่าที่ทำแล้ว

- [x] `site` (ชื่อ SE FINAL, `storagePrefix: 'se-final-2026'`) และ `<title>` ใน `index.html`
- [x] ธีมดำ + สีประจำบทแดง/เขียวตาม SE-Summary
- [x] ลบบทตัวอย่าง, widget สถิติ (NormalArea, CLTSimulator, populations), ตาราง z/t/χ²
- [x] หน้า quiz แยกเป็นช้อยส์ท้ายแต่ละบท (`mcq.ts`) + หน้า overview รวมคะแนน
- [x] `floatingPanel` = แท็บ "สูตรลัด" (Testing, Ops/SRE, SQA)
- [x] component ใหม่: `<Q>`/`<Ans>`, `<Diagram>`, `explain` ในช้อยส์
- [x] `CLAUDE.md`
- [x] GitHub repo https://github.com/meephuu/se-summary + Pages https://meephuu.github.io/se-summary/ (Source: GitHub Actions)

## บันทึกงานล่าสุด (2026-11-27)

- เพิ่มหน้า **Mock Exam** (`src/chapters/01-mock/`, id `mock`, เมนูกลุ่มภาพรวม) — ตอนที่ 1 ถูก/ผิด 12 ข้อ (6 คะแนน) · ตอนที่ 2 ข้อเขียน 20 ข้อแยกตามบท (54 คะแนน, แบ่งตามสัดส่วน 8/9/6/6/19/6) · ตอนที่ 3 ช้อยส์รวม 18 ข้อ (`mcq.ts`, set `mock`)
- `<Q>` มี prop ใหม่ `ch="<chapter id>"` (ป้าย "บท N" กดไปหน้าบท) และ `pts={n}` (คะแนนชิดขวา)
- ตัวเลขทุกข้อตรวจด้วย python แล้ว (availability 0.9750/0.9949, error budget เหลือ 7.2 นาที, DRE 0.8, availability 98.90%, CFR 15%, CFG C = 4)
- ไอเดียต่อ: ตัวจับเวลาในหน้า Mock

## บันทึกงานก่อนหน้า (2026-11-26)

- สร้างเว็บทั้งหมดจาก template ในเซสชันเดียว ตรวจใน browser แล้วทุกหน้า: ไม่มี error, diagram ไม่ชนกัน, มือถือ 375px ไม่ล้น
- ข้อสังเกตจากเอกสาร
  - ECP 2 ตัวแปร (0<x<200, 0<y<10): รุ่นพี่ตอบ 6 class / 9 เคสแต่ไม่ชัวร์ → เฉลยให้ทั้ง 9 (ทุก combination) และ 5 (weak ECP)
  - V-model: สไลด์จับ Requirements spec ↔ System testing แต่คำถามฝั่ง CEDT ตอบ Acceptance testing → ไม่ออกเป็นช้อยส์เพื่อเลี่ยงความกำกวม
  - client-server / thin-thick client / cloud SaaS-PaaS-IaaS มาจากสไลด์เก่าในโน้ตรุ่นพี่ ไม่อยู่ในบท 13 ปีนี้ → ใส่เป็นหัวข้อ "จากข้อสอบเก่า"
  - Integrity ในสไลด์บท 18 ปัดเป็น 0.98 (คำนวณจริง 0.9875)
- ไอเดียที่ยังไม่ทำ
  - เจ้าของขอ ~70 ข้อ ตอนนี้มี 130 — ถ้าเยอะไปให้ตัดช้อยส์บทที่ไม่มีป้าย "แนวปีก่อน" ก่อน
  - ~~หน้าโจทย์รวม~~ (ทำเป็น Mock Exam แล้ว) / โหมดจับเวลาเหมือนสอบจริง
  - cheat sheet 1 หน้า (ยังไม่มีหน้า cheat-sheet)
