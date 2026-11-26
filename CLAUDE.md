# CLAUDE.md – เว็บสรุป + โจทย์ SE Final

เว็บสรุปแบบรวบรัด + **โจทย์ท้ายบท (เน้นโจทย์)** สำหรับสอบไฟนอล วิชา **2110423 Software Engineering** ของ Meephu (Phu, วิศวะคอมฯ จุฬาฯ)
สร้างจาก template `exam-summary-template` (https://github.com/meephuu/exam-summary-template) · คุยกับเจ้าของเป็น**ภาษาไทย**เสมอ · สถานะงานล่าสุดอยู่ใน `HANDOFF.md` (อ่านคู่กัน)

- โฟลเดอร์ในเครื่อง: `D:\Work-Uni\year3\SE\final-exam\se-final-web` (ไฟล์ต้นฉบับอยู่โฟลเดอร์แม่)
- GitHub: https://github.com/meephuu/se-summary (public) · เว็บ: https://meephuu.github.io/se-summary/
- Deploy: `.github/workflows/deploy.yml` build แล้วขึ้น GitHub Pages ทุกครั้งที่ push `main` · เปิด offline ได้ที่ `dist/index.html` หลัง `npm run build`
- Git: repo อยู่ในโฟลเดอร์นี้ (ไม่ใช่โฟลเดอร์แม่) · commit ในเครื่องแล้วค่อย push (`gh` login เป็น meephuu แล้ว) · ดูผล deploy ด้วย `gh run list -R meephuu/se-summary -L 1`

## เอกสารต้นฉบับ

เนื้อหาทุกบท**ต้องอิงจากเอกสารจริง** ห้ามแต่งตัวเลขในสไลด์ขึ้นเอง โจทย์ที่แต่งเพิ่มต้องคำนวณตรวจก่อนใส่ (ใช้ python ตรวจตัวเลข)

- ในเครื่อง: `D:\Work-Uni\year3\SE\final-exam\` — สไลด์ `08_…pdf` ถึง `19_…pdf` (ไม่มีบท 11), `SE-Summary.pdf`, `SE-final-exam-note-from-lastyear.pdf`
- PDF สองไฟล์หลักเป็นรูปเกือบทั้งหมด (`pdftotext` ได้แต่อังกฤษ ภาษาไทยหาย) → อ่านด้วย Read แบบ `pages` ทีละ ~7 หน้า
- claude.ai artifacts (Claude Docs) "สรุป SE บท N" ของเจ้าของ อ่านด้วย Claude Docs connector `read` (ref project = id สั้นในลิงก์ → ได้ node id → read node)
  - บท 17 SCM `TvDqSJ13negbG2P4LB7nK2` · บท 18 SQA `HmnZGEQv9jx5WHiQxZ3BvN` · บท 19 Standards `TfXACDUtSrFXSgvnMwbcXt` (สามบทนี้ไม่มีใน SE-Summary.pdf)

| ไฟล์ | เนื้อหา | ใช้ทำ |
|---|---|---|
| SE-Summary.pdf (40 หน้า) | หน้า 1 = สัดส่วนคะแนน · สรุปบท 8, 9, 10, 12, 14, 15, 13, 16 (เรียงตามไฟล์) | สรุปทุกบท + สีธีม |
| SE-final-exam-note-from-lastyear.pdf (27 หน้า) | โน้ตข้อสอบปีก่อนของรุ่นพี่ (CP + CEDT) | โจทย์ที่ติดป้าย "แนวปีก่อน" |
| artifacts บท 17–19 | สรุป SCM, SQA, ISO/IEC 29110 | บท 17 (+SQA), 19 |

**ขอบเขตและคะแนน:** บท 8 Design 3% + Bad Smell 1% · 9 Testing 4% · 10 UI 3% · 13 Arch & NFRs 3% · **12 Deploy + 14 Security + 15 DevOps/DevSecOps รวมกัน 8%** (ไม่ใช่บท 14 อย่างเดียว 8% — SE-Summary หน้าแรกเขียน "sum 8%" ทั้งสองแถว) · 16, 17, 19 บทละ 1% (บท 18 SQA ไม่มีในตาราง เจ้าของให้รวมไว้กับบท 17)
**กติกาสอบ:** ข้อสอบจริงเป็นข้อเขียน (เว็บนี้ผสมข้อเขียน/วาด + ช้อยส์)
**ข้อสอบเก่าเน้น:** Docker (image/container, port, compose, Dockerfile cache, multi-stage), security (cookie, XSS, password/Argon2, OAuth/OIDC/SSO/Casbin), testing (coverage, cyclomatic, ECP/BVA, decision table, stub/driver), GitHub Actions YAML

## โครงแต่ละบท (ใช้เหมือนกันทุกบท)

1. สรุป**สั้น** (bullet + ตาราง) ไม่ยาวกว่าสรุปของเจ้าของ · บท 1% สรุปแค่ไม่กี่บรรทัด
2. `<div className="practice-divider">โจทย์ท้ายบท N — …</div>`
3. `## โจทย์ข้อเขียน` — `<Q n={1} kind="เขียน|วาด|คำนวณ|ถูก/ผิด|จับคู่|เติมคำ|แก้โค้ด" past>` … `<Ans>เฉลย</Ans>` `</Q>` (`past` = แนวข้อสอบปีก่อน)
4. `## โจทย์ช้อยส์` — `<QuizSet id="<chapter id>" />` (ช้อยส์อยู่ใน `src/chapters/<folder>/mcq.ts`)
5. ปิดด้วย `<Tip title="ทิปบทนี้">` ถ้ามีข้อมูลจากรุ่นพี่

- โจทย์วาด: เฉลยเป็น `<Diagram>` + บอกว่า "ต้องมีอะไร" · วาด CFG ด้วย `shape: 'circle'`, deployment node ด้วย `shape: 'node3d'`, trust boundary ด้วย `groups`
- ตรวจ diagram ในเบราว์เซอร์ทุกครั้ง (label ชนกล่องง่าย → ใช้ `labelOffset` และเว้นระยะ node ≥ 150px)
- ช้อยส์: ใช้ `makeSet(id, 'บท N · ชื่อ', topic, [...])` จาก `src/chapters/quiz/mc.ts` · `q`/`explain` เป็น HTML (ใช้ `&lt;` แทน `<`) · `answer` index เริ่ม 0 · ใส่ `explain` ทุกข้อที่ไม่ชัดเอง · set id **ต้องตรงกับ chapter id** (หน้า overview ลิงก์ไปบทด้วย id นี้)
- ธีม: พื้นดำ `#0c0c0c` · บทแดง `#ef5d3e` (8, 10, 13, 14, 17) / บทเขียว `#9cdc8c` (9, 12, 15, 16, 19) ตามสีใน SE-Summary · เลขบท "CH8" และหัวข้อ `##` ใช้ Google Sans ตัวหนา (เจ้าของไม่ชอบฟอนต์ลายมือ — อย่าใช้) · หิมะตกทั้งเว็บ (`src/components/layout/Snow.tsx`, canvas หลังเนื้อหา, ปุ่ม ❄ เปิด/ปิด จำใน localStorage `se-final-2026:snow-on`, เปิดเป็นค่าเริ่มต้นแม้ OS ตั้ง reduced motion เพราะเจ้าของขอ) · กล่องระวัง = เหลือง `#f5cf5b`, ทิป = ม่วง `#c4a1ff` · `**ตัวหนา**` = ไฮไลต์ปากกาเน้น
- ภาษาไทย ศัพท์เทคนิคเป็นอังกฤษ · `##` มีเลขและสารบัญอัตโนมัติ ห้ามใส่เลขเอง
- รายละเอียด component: `docs/components.md`

## โค้ด

React 19 + Vite 8 + TypeScript + MDX (`remark-math` + `rehype-katex`) + `vite-plugin-singlefile` → `dist/index.html` ไฟล์เดียว (~1.1 MB)

```
src/site.config.ts                  ⚙️ ชื่อเว็บ, ธีม (สีดำ/แดง/เขียว), CHAPTERS (overview + 10 บท), floatingPanel = สูตรลัด
src/chapters/00-overview/           หน้าภาพรวม: ตารางคะแนน + แนวข้อสอบ + <QuizOverview />
src/chapters/01-mock/               Mock Exam รวมทุกบท (<Q ch="testing" pts={3}> = ป้ายบท + คะแนน) + mcq.ts set 'mock'
src/chapters/NN-xxx/content.mdx     สรุป + โจทย์ข้อเขียนของแต่ละบท
src/chapters/NN-xxx/mcq.ts          ช้อยส์ของบทนั้น
src/chapters/quiz/questions.ts      รวม mcq ทุกบทให้ Quiz · quiz/mc.ts = makeSet()
src/components/content/             Callout, Solution, Compare, Figure, Diagram, Question (Q/Ans), mdxComponents.ts ← ลงทะเบียน component ให้ MDX
src/components/quiz/Quiz.tsx        QuizOverview, QuizSet (มีช่อง explain, ลิงก์ไปหน้าบท)
src/components/panel/formulaTabs.tsx แท็บสูตรลัด: Testing / Ops-SRE / SQA + เครื่องคิดเลข
src/components/layout/              AppShell (brand ตัวหนาสีแดง), ChapterHeader ("CH8"), …
src/styles/global.css               ท้ายไฟล์ = สไตล์ของเว็บนี้ (highlight, h2, diagram, pre, practice-divider, past-tag)
src/styles/fonts.css                Google Sans (ไทย/อังกฤษ/กรีก)
```

- เพิ่มบท: สร้าง `src/chapters/NN-xxx/content.mdx` + `mcq.ts` → เพิ่มใน `CHAPTERS` และ `src/chapters/quiz/questions.ts`
- routing เป็น hash (`#/design`, `#/testing`, …) เปิดไฟล์จากดิสก์ได้

### ข้อควรระวัง MDX
- `<` และ `{ }` นอกสูตร/โค้ดต้อง escape (`\<`) · ในโค้ดบล็อก ``` ใช้ได้ปกติ
- เนื้อหาใน component เว้นบรรทัดว่างก่อน/หลัง ห้ามย่อหน้าด้วย space
- `title="…"` เป็น string ธรรมดา ห้ามมีสูตร
- สูตร inline ยาว ๆ ทำให้จอมือถือล้น (MathML ที่ซ่อนอยู่กินที่) → เขียนเป็นตัวเลขธรรมดา หรือใช้ `$$…$$`
- ตาราง GFM: ห้ามมี `|` ในสูตร · `%` ในสูตรต้องเป็น `\%`

## คำสั่ง (Windows, เครื่องเจ้าของ)

```bash
npm run dev        # dev server http://localhost:5173
npm run build      # สร้าง dist/index.html
npm run typecheck
```
preview ใน Claude desktop: `.claude/launch.json` อยู่ที่โฟลเดอร์แม่ `final-exam` (config ชื่อ `se-final-web` รัน `npm --prefix se-final-web run dev`)

## Workflow ของ Claude

1. แก้ไฟล์ → `npm run typecheck` + `npm run build`
2. **ตรวจก่อนส่ง** ใน browser pane (เปิดแท็บใหม่ ไม่ไปยุ่งแท็บที่เจ้าของกำลังอ่าน): ทุกหน้า `.katex-error` = 0, ไม่มี "ไม่พบชุด", ดูภาพ diagram, มือถือ 375px `scrollWidth` = 375
3. ถ้าเผลอกดตอบช้อยส์ตอนทดสอบ กด "ลองใหม่" คืน (คะแนนเก็บใน localStorage `se-final-2026:quiz`)
4. อัปเดต `HANDOFF.md` แล้วสรุปให้เจ้าของสั้น ๆ เป็นภาษาไทย

## สิ่งที่เจ้าของเคยตัดสินใจ
- เว็บนี้**ไม่เน้นสรุป เน้นโจทย์** · แยกหน้าละบท มีสรุป + โจทย์ · บทคะแนนน้อยไม่ต้องเน้น
- โจทย์ผสมช้อยส์ + ข้อเขียน + วาด · โจทย์วาด = วาดบนกระดาษแล้วกดดูเฉลย (ไม่ทำกระดานวาดในเว็บ) · ประมาณ ~70 ข้อ (ตอนนี้มี 130 ข้อ)
- ไม่ publish เป็น artifact · ขึ้น GitHub Pages ที่ meephuu/se-summary เพื่อเปิดได้ทุกเครื่อง (2026-11-26)
- สีตาม SE-Summary พื้นหลังดำ · (จากเว็บ CEM II) ไม่เอาไอคอนข้างชื่อเว็บในแถบเมนู
