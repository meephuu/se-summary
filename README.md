# SE Final · สรุป + โจทย์

🌐 **เปิดเว็บ:** https://meephuu.github.io/se-summary/

เว็บทบทวนก่อนสอบไฟนอล **2110423 Software Engineering** — หน้าละบท (บท 8–19) มี**สรุปสั้น**แล้วตามด้วย**โจทย์** ทั้งข้อเขียน/วาด (กดดูเฉลย) และช้อยส์ (รู้ผลทันทีพร้อมคำอธิบาย)
สร้างจาก [exam-summary-template](https://github.com/meephuu/exam-summary-template) (React + Vite + MDX + KaTeX) · build เป็น **HTML ไฟล์เดียว** เปิด offline ได้

## เปิดใช้

เปิด `dist/index.html` ด้วยเบราว์เซอร์ได้เลย (ไม่ต้องมี server)

## แก้เนื้อหา

```bash
npm install         # ครั้งแรก
npm run dev         # http://localhost:5173 ดูผลสดระหว่างแก้
npm run build       # สร้าง dist/index.html ใหม่
npm run typecheck   # ตรวจ TypeScript
```

| อยากแก้ | ไฟล์ |
|---|---|
| สรุป + โจทย์ข้อเขียนของบท | `src/chapters/<NN-xxx>/content.mdx` |
| ช้อยส์ของบท | `src/chapters/<NN-xxx>/mcq.ts` |
| ชื่อเว็บ, สี, รายชื่อบท | `src/site.config.ts` |
| สูตรในปุ่ม "สูตรลัด" | `src/components/panel/formulaTabs.tsx` |
| ตารางคะแนน / แนวข้อสอบ | `src/chapters/00-overview/content.mdx` |

### เขียนโจทย์ข้อเขียน (ใน `content.mdx`)

```mdx
<Q n={1} kind="วาด" past>

โจทย์ …

<Ans>

เฉลย … (ใส่ <Diagram … /> ได้)

</Ans>
</Q>
```

`kind` = เขียน / วาด / คำนวณ / ถูก/ผิด / จับคู่ / เติมคำ / แก้โค้ด · `past` = ติดป้าย "แนวข้อสอบปีก่อน"

### เขียนช้อยส์ (ใน `mcq.ts`)

```ts
{ q: 'คำถาม (HTML)', choices: ['a', 'b', 'c', 'd'], answer: 1, explain: 'ทำไมถึงตอบ b', past: true }
```

`answer` เริ่มนับที่ 0 · ใส่ array ได้ถ้ารับหลายคำตอบ

## โครงสร้าง

```
src/site.config.ts              ⚙️ ชื่อเว็บ, ธีม, บท, ปุ่มสูตรลัด
src/chapters/00-overview/       หน้าภาพรวม (คะแนน + แนวข้อสอบ + คะแนนช้อยส์รวม)
src/chapters/NN-xxx/            content.mdx (สรุป + ข้อเขียน) + mcq.ts (ช้อยส์)
src/chapters/quiz/              questions.ts (รวมช้อยส์ทุกบท), mc.ts (makeSet)
src/components/content/         Callout, Solution, Compare, Figure, Diagram, Question (Q/Ans), mdxComponents.ts
src/components/quiz/            QuizOverview, QuizSet
src/components/panel/           FloatingPanel + formulaTabs (สูตรลัด)
src/components/layout/          AppShell, ChapterHeader, PageSearch, TableOfContents, …
src/styles/                     themes.ts, global.css (สไตล์เฉพาะเว็บนี้อยู่ท้ายไฟล์), fonts.css
CLAUDE.md                       คำอธิบายโปรเจกต์ให้ Claude
HANDOFF.md                      สถานะงานล่าสุด
docs/components.md              วิธีใช้ทุก component
```

routing เป็น hash (`#/testing`, `#/security`, …) จึงเปิด `dist/index.html` จากดิสก์ได้

ฟีเจอร์ของ template ทั้งหมด: [`FEATURES.md`](FEATURES.md)
