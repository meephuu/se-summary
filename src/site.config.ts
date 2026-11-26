/**
 * ⚙️  SITE CONFIG – the one file to edit when starting a new subject.
 *
 *  1. `site`          name of the site / course shown in the sidebar and browser tab
 *  2. `theme`         colours (preset or your own) + light/dark mode
 *  3. `CHAPTERS`      the menu: chapters and extra pages
 *  4. `floatingPanel` optional button at the bottom right that opens reference tables
 *
 * Chapter content lives in src/chapters/<folder>/content.mdx. See README.md for the full guide.
 */
import { lazy } from 'react'
import type { Chapter } from './chapters/registry'
import type { FloatingPanelConfig } from './components/panel/FloatingPanel'
import { FORMULA_TABS } from './components/panel/formulaTabs'
import type { ThemeConfig } from './styles/themes'

/* ───────────────────────── 1. site ───────────────────────── */

export const site = {
  title: 'SE Final · สรุป + โจทย์',
  brand: 'SE FINAL' as string,
  brandSub: 'Summary · Practice' as string,
  course: '2110423 Software Engineering · ไฟนอล',
  footer: '2110423 Software Engineering',
  lessonsHeading: 'บทเรียน (สรุป + โจทย์)',
  extrasHeading: 'ภาพรวม',
  storagePrefix: 'se-final-2026',
}

/* ───────────────────────── 2. theme ───────────────────────── */
/* Dark, near-black page like the printed SE-Summary: red-orange chapters + soft green chapters. */

const RED = '#ef5d3e'
const GREEN = '#9cdc8c'

export const theme: ThemeConfig = {
  accent: { light: '#c8412a', dark: RED },
  base: 'neutral',
  mode: 'dark',
  overrides: {
    dark: {
      '--bg': '#0c0c0c',
      '--surface': '#141414',
      '--surface-2': '#1c1b1a',
      '--border': '#2a2827',
      '--text': '#ecebe8',
      '--muted': '#a9a5a0',
      '--ex': '#9cdc8c',
      '--ex-soft': '#121c10',
      '--warn': '#f5cf5b',
      '--warn-soft': '#211c0c',
      '--tip': '#c4a1ff',
      '--tip-soft': '#1b1528',
    },
  },
}

/* ───────────────────────── 3. chapters / menu ───────────────────────── */

export const CHAPTERS: Chapter[] = [
  {
    id: 'overview',
    no: '★',
    group: 'extra',
    title: 'Overview & Score',
    subtitle: 'ภาพรวม + คะแนนรวม',
    source: 'SE-Summary.pdf',
    blurb: 'สัดส่วนคะแนนแต่ละบท แนวข้อสอบจากรุ่นพี่ และคะแนนช้อยส์รวมทุกบท',
    Content: lazy(() => import('./chapters/00-overview/content.mdx')),
  },
  {
    id: 'mock',
    no: 'M',
    group: 'extra',
    title: 'Mock Exam',
    subtitle: 'ข้อสอบจำลอง',
    source: 'ทุกบท',
    blurb: 'ข้อสอบจำลองรวมทุกบท เต็ม 60 คะแนน แบ่งตามสัดส่วนจริง — ถูก/ผิด, ข้อเขียน/วาด/คำนวณ และช้อยส์รวม · โจทย์ใหม่ปนแนวข้อสอบปีก่อน',
    Content: lazy(() => import('./chapters/01-mock/content.mdx')),
  },
  {
    id: 'design',
    no: 8,
    title: 'Software Design + Bad Smell',
    subtitle: 'Software Design',
    source: '08_Software_Design.pdf',
    blurb: 'coupling/cohesion, green software, architectural vs detailed design, design patterns, bad smell & refactoring · 3% + 1%',
    accent: RED,
    Content: lazy(() => import('./chapters/08-design/content.mdx')),
  },
  {
    id: 'testing',
    no: 9,
    title: 'Software Testing',
    subtitle: 'Software Testing',
    source: '09_Software_Testing.pdf',
    blurb: 'white/black box, coverage, cyclomatic complexity, ECP, BVA, decision table, integration, system, acceptance · 4%',
    accent: GREEN,
    Content: lazy(() => import('./chapters/09-testing/content.mdx')),
  },
  {
    id: 'ui',
    no: 10,
    title: 'UI Design',
    subtitle: 'UI Design',
    source: '10_UI_Design.pdf',
    blurb: 'หลักการ UI, ease of learning/use, UI design process, WND, navigation, input/output design · 3%',
    accent: RED,
    Content: lazy(() => import('./chapters/10-ui/content.mdx')),
  },
  {
    id: 'deploy',
    no: 12,
    title: 'Deploy & Operate (Docker)',
    subtitle: 'Deploy & Docker',
    source: '12_Deploy_Docker.pdf',
    blurb: 'SRE, SLI/SLO/SLA, deployment environments, Docker, compose, deployment strategies, observability · บท 12 + 14 + 15 รวม 8%',
    accent: GREEN,
    Content: lazy(() => import('./chapters/12-deploy/content.mdx')),
  },
  {
    id: 'security',
    no: 14,
    title: 'Design for Security',
    subtitle: 'Design for Security',
    source: '14_Design_for_Security.pdf',
    blurb: 'threat modeling, OWASP Top 10, authN/authZ, OAuth/OIDC/SSO, JWT, cookie, password storage, XSS/CSRF/SSRF · บท 12 + 14 + 15 รวม 8%',
    accent: RED,
    Content: lazy(() => import('./chapters/14-security/content.mdx')),
  },
  {
    id: 'devsecops',
    no: 15,
    title: 'DevOps, CI/CD, DevSecOps',
    subtitle: 'DevOps & DevSecOps',
    source: '15_DevSecOps.pdf',
    blurb: 'CALMS, CI vs Continuous Delivery vs Deployment, DORA, GitHub Actions, SAST/SCA/DAST, security gates · บท 12 + 14 + 15 รวม 8%',
    accent: GREEN,
    Content: lazy(() => import('./chapters/15-devsecops/content.mdx')),
  },
  {
    id: 'architecture',
    no: 13,
    title: 'Software Architecture & NFRs',
    subtitle: 'Architecture & NFRs',
    source: '13_Software_Architecture_NFRs.pdf',
    blurb: 'architecture vs design, FR/NFR/ASR, ADR, availability, stateless, deployment diagram, client-server, cloud, monolith vs microservices · 3%',
    accent: RED,
    Content: lazy(() => import('./chapters/13-architecture/content.mdx')),
  },
  {
    id: 'maintenance',
    no: 16,
    title: 'Software Maintenance',
    subtitle: 'Maintenance',
    source: '16_Software_Maintenance.pdf',
    blurb: 'maintenance vs evolution, 4 types, staged model, change mini-cycle, maintenance team · 1%',
    accent: GREEN,
    Content: lazy(() => import('./chapters/16-maintenance/content.mdx')),
  },
  {
    id: 'scm-sqa',
    no: 17,
    title: 'SCM + SQA (Umbrella Activities)',
    subtitle: 'SCM + SQA',
    source: '17_SCM.pdf + 18_SQA.pdf',
    blurb: 'baseline, SCI, change control, audit · QA vs QC, FTR, quality metrics (MTBF, DRE, availability) · 1%',
    accent: RED,
    Content: lazy(() => import('./chapters/17-scm-sqa/content.mdx')),
  },
  {
    id: 'standards',
    no: 19,
    title: 'Software Standards (ISO/IEC 29110)',
    subtitle: 'Standards',
    source: '19_Software_Standards.pdf',
    blurb: 'VSE, PM 4 activities, SI 6 activities, 22 work products, rating NI/PI/LI/CI · 1%',
    accent: GREEN,
    Content: lazy(() => import('./chapters/19-standards/content.mdx')),
  },
]

/* ───────────────────────── 4. floating panel ───────────────────────── */

export const floatingPanel: FloatingPanelConfig | null = {
  title: 'สูตรที่ต้องคำนวณ',
  buttonLabel: 'สูตรลัด',
  tabs: FORMULA_TABS,
}
