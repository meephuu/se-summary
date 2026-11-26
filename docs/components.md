# Components

ทุกอย่างในหน้านี้ใช้ใน `content.mdx` ได้ทันทีโดยไม่ต้อง import (ลงทะเบียนไว้ใน `src/components/content/mdxComponents.ts`)
ดูตัวอย่างจริงได้ในบท "วิธีใช้ template" และ "Widget ตัวอย่าง" ของเว็บ

## กล่องเนื้อหา (`components/content/`)

| Component | ใช้กับ | สี |
|---|---|---|
| `<Def>` | นิยาม ทฤษฎีบท | `--def` (= accent) |
| `<Example>` | ตัวอย่างโจทย์ | `--ex` เขียว |
| `<Warn>` | จุดที่คนพลาด | `--warn` ส้ม |
| `<Tip>` | ทิปสอบ สูตรลัด | `--tip` ม่วง |
| `<Callout type="def\|ex\|warn\|tip">` | ตัวเต็มของสี่ตัวบน | |

ทุกตัวรับ `title="…"` (ข้อความธรรมดา ห้ามมีสูตร) ถ้าไม่ใส่จะใช้ชื่อปกติ (นิยาม, ตัวอย่าง, ระวัง!, ทิปสำหรับสอบ แก้ได้ที่ `CALLOUT_LABEL` ใน `Callout.tsx`)

```mdx
<Example title="ตัวอย่าง: โยนเหรียญ">

โยนเหรียญ 3 ครั้ง โอกาสได้หัวอย่างน้อย 1 ครั้งเท่าไร?

<Solution>

$1 - (1/2)^3 = 7/8$

</Solution>

</Example>
```

- `<Solution label="ดูเฉลย">` ซ่อนวิธีทำ กดเปิดได้ (ค่าเริ่มต้นของ label คือ "ดูวิธีทำ")
- `<Compare>` + `<CompareItem title="…">` การ์ดเทียบสองฝั่ง (หรือมากกว่า) บนมือถือเรียงลงล่าง

### รูปประกอบ `<Figure>`

```mdx
<Figure src="router-analogy" caption="Forwarding vs routing (สไลด์ 4-8)" width={600} />
```

- `src` = ชื่อไฟล์ใน `src/assets/slides/` **ไม่ต้องใส่ .jpg** (รองรับ .jpg เท่านั้น) · `width` ไม่ใส่ = เต็มคอลัมน์
- รูปถูกฝังเข้า `dist/index.html` ตอน build (เปิด offline ได้) วางบนการ์ดพื้นขาว เหมาะกับรูปครอปจากสไลด์
- ครอปจาก PDF: `pdftoppm -r 150 -f N -l N -jpeg file.pdf out` → `convert -crop WxH+X+Y` → ย่อ ≤1000px, jpg q≈78
- ถ้าชื่อผิดจะขึ้น `[ไม่พบรูป …]` แทน

## Widget (`components/interactive/`)

| Component | คืออะไร |
|---|---|
| `<ExampleWidget />` | พาราโบลา $ax^2+bx+c$ **ตัวเริ่มต้นสำหรับก๊อปไปทำใหม่** มีคอมเมนต์อธิบายทุกขั้น |

### ชิ้นส่วนสำหรับสร้าง widget

```tsx
<Widget title="ชื่อ" hint="คำอธิบายสั้นๆ ว่าให้ลองทำอะไร">
  <Controls>
    <Slider label="n" value={n} min={1} max={100} step={1} onChange={setN} />
  </Controls>
  <ButtonRow>
    <button onClick={…}>ปุ่มลัด</button>
  </ButtonRow>
  <PlotCanvas canvasRef={ref} label="คำอธิบายกราฟสำหรับ screen reader" height={280} />
  <Readout>ผลลัพธ์ <b>ตัวเลขสำคัญ</b></Readout>
</Widget>
```

วาดกราฟ:

```ts
const ref = useCanvas((g, w, h) => {
  const f = drawFrame(g, w, h, { xlo: -5, xhi: 5, ymax: 1 })   // แกน + เส้น grid, คืน X(), Y(), left/right/top/bottom
  g.strokeStyle = cssVar('--accent')                             // สีจากธีมเสมอ ห้าม hard-code
  g.fillStyle = withAlpha(cssVar('--accent'), 0.3)
  drawMarker(g, f, 0, 'μ')                                       // เส้นประแนวตั้ง + ป้าย
})
```

`useCanvas` วาดใหม่เองทุกครั้งที่ state เปลี่ยน ขนาดเปลี่ยน หรือสลับโหมดมืด

ขั้นตอนเพิ่ม widget ใหม่: ก๊อป `ExampleWidget.tsx` → แก้ → เพิ่มชื่อใน `mdxComponents.ts` → ใช้ `<MyWidget />` ใน MDX

### lib

| ไฟล์ | มีอะไร |
|---|---|
| `lib/math.ts` | `fmt`, `range`, `erf`, `normalCdf/Pdf`, `tCdf/Pdf`, `chi2Cdf`, `logGamma`, `betaInc`, `gammaIncLower`, `invertCdf` (หาค่าผกผันด้วย bisection) |
| `lib/plot.ts` | `drawFrame`, `drawMarker`, `cssVar`, `withAlpha`, `niceTicks` |
| `lib/random.ts` | `mulberry32(seed)` ตัวสุ่มกำหนด seed, `newSeed()` |
| `lib/hooks.ts` | `useCanvas`, `useHashRoute`/`navigate`, `useHeadings`, `useActiveHeading`, `useScrollProgress`, `useAutoHideScrollbar` |

## โจทย์ข้อเขียน / วาด (`components/content/Question.tsx`)

```mdx
<Q n={3} kind="วาด" past>

โจทย์ …

<Ans>

เฉลย … (ใส่ตาราง โค้ด หรือ <Diagram /> ได้)

</Ans>
</Q>
```

- `kind`: `เขียน` (ค่าเริ่มต้น) · `วาด` · `คำนวณ` · `ถูก/ผิด` · `จับคู่` · `เติมคำ` · `แก้โค้ด`
- `past` → ป้าย "แนวข้อสอบปีก่อน" · `<Ans label="…">` เปลี่ยนข้อความปุ่ม (ค่าเริ่มต้น "ดูเฉลย")
- ตัวคั่นก่อนส่วนโจทย์: `<div className="practice-divider">โจทย์ท้ายบท N</div>`

## Diagram (`components/content/Diagram.tsx`)

กล่อง + ลูกศร วาดด้วย SVG สีตามธีม/สีบท ใช้ทำเฉลยข้อวาดและรูปในโจทย์

```mdx
<Diagram width={640} height={200} caption="คำอธิบายใต้รูป"
  groups={[{ x: 230, y: 20, w: 400, h: 160, label: 'Trust boundary', dashed: true }]}
  nodes={[
    { id: 'a', x: 100, y: 100, label: 'Client', sub: '«device»', shape: 'node3d' },
    { id: 'b', x: 400, y: 100, label: 'Server\napp.js', tone: 'accent' },
  ]}
  edges={[{ from: 'a', to: 'b', label: 'HTTPS', labelOffset: -12, arrow: 'both' }]} />
```

- node: `x, y` = จุดกลาง · `label` ขึ้นบรรทัดใหม่ด้วย `\n` · `sub` = บรรทัดเล็กสีเทาด้านบน (stereotype) · `w`, `h`
- `shape`: `box` (ค่าเริ่มต้น) · `round` · `pill` · `circle` (CFG node, ใช้ `w` เป็นเส้นผ่านศูนย์กลาง) · `node3d` (UML deployment node) · `note`
- `tone`: `accent` · `muted` · `ok` · `bad` · `plain`
- edge: `arrow` = `end` (ค่าเริ่มต้น) / `both` / `none` · `dashed` · `curve` (โค้ง px, บวก = ซ้ายของทิศทาง ใช้กับ back edge ของ loop) · `labelOffset` (ขยับ label ตั้งฉากกับเส้น)
- `groups` = กรอบพื้นหลัง (trust boundary, docker host) · `maxWidth` จำกัดความกว้างที่แสดง
- วาดเสร็จต้องเปิดดูจริง: label ชนกล่องง่ายถ้า node ห่างกันไม่ถึง ~150px

## ช้อยส์ (`components/quiz/`)

ช้อยส์ท้ายแต่ละบท กดแล้วรู้ผลทันที แสดง `explain` หลังตอบ คำตอบจำใน localStorage (`<storagePrefix>:quiz`)

- เขียนใน `src/chapters/<folder>/mcq.ts` ด้วย `makeSet` (`src/chapters/quiz/mc.ts`):
  ```ts
  export const design = makeSet('design', 'บท 8 · Software Design', 'Software Design', [
    { q: 'คำถาม (HTML)', choices: ['a', 'b', 'c', 'd'], answer: 3, explain: 'เหตุผล (HTML)', past: true },
  ])
  ```
  - set id **ต้องตรงกับ chapter id** (QuizOverview ลิงก์ไปหน้าบทด้วย id นี้) · `answer` เริ่ม 0 ใส่ array ได้ · `past` = ป้าย "แนวปีก่อน"
  - เพิ่มชุดใหม่แล้วต้องใส่ใน `src/chapters/quiz/questions.ts`
- ใน MDX: `<QuizSet id="design" />` ท้ายบท · `<QuizOverview />` (คะแนนรวมทุกบท, ตัวกรอง, กดชื่อบทเพื่อไปที่ชุดนั้น) อยู่หน้า overview

## แผงสูตรลัด (`components/panel/`)

ปุ่ม **สูตรลัด** มุมขวาล่าง ตั้งค่าใน `floatingPanel` ของ `site.config.ts` (`tabs: FORMULA_TABS`, หรือ `null` เพื่อซ่อน)

- `formulaTabs.tsx`: แท็บ Testing (cyclomatic, BVA, decision table + เครื่องคิด C), Ops/SRE (error budget, availability ต่ออนุกรม, SCI), SQA (availability, MTBF, DRE, integrity + เครื่องคิด availability)
- ชิ้นส่วนใน `PanelParts.tsx`: `Note`, `Grid`, `Calc`, `NumInput`, `Toggle`, `f4`
- แท็บคือ object `{ id, label, render: () => <… /> }` แท็บที่เลือกล่าสุดถูกจำไว้ในเบราว์เซอร์
## Layout (ปกติไม่ต้องแก้)

- `ChapterMenu` เมนูสองกลุ่ม: บทเรียน (เลข) และหน้าเสริม (`group: 'extra'`, ตัวอักษร)
- `TableOfContents` สารบัญจากหัวข้อ `##` ไฮไลต์หัวข้อที่กำลังอ่าน
- `ReadingPosition` จำตำแหน่งที่อ่านของแต่ละบท เปิดบทแล้วเลื่อนกลับไปที่เดิมให้ พร้อมแจ้งเตือนเล็กๆ ที่มีปุ่มกลับขึ้นด้านบน
- `ReadingProgress` แถบความคืบหน้าด้านบน
- `ChapterHeader` หัวบท: เลขบทตัวใหญ่ + "Chapter N" + ชื่อ + ที่มา + คำอธิบายสีของกล่อง
- `AppShell` พับแถบเมนูซ้ายได้ (ปุ่ม ‹ หรือคีย์ `[`, จำค่าไว้) · ชื่อเว็บใหญ่ใช้ `site.brand`/`site.brandSub` ถ้าตั้งไว้
- `PageSearch` ค้นหาข้อความในหน้า มุมขวาบน: ปุ่ม / `Ctrl+F` / `/` เปิด · `Enter`/`Shift+Enter` ถัดไป/ก่อนหน้า · `Esc` ปิด · กด `Ctrl+F` ซ้ำในช่อง = find ของเบราว์เซอร์ · ค้นใน `<Solution>` ที่พับอยู่ด้วยแล้วกางให้ · สีไฮไลต์ `::highlight(page-search…)` ใน `styles/global.css`
- สีประจำบท: ใส่ `accent: '#hex'` ในบทนั้นใน `CHAPTERS` → หัวข้อ, widget, ป้ายเลขในเมนูเปลี่ยนสีตาม (`applyChapterAccent` ใน `styles/themes.ts`)
