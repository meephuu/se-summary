import type { MDXComponents } from 'mdx/types'
import { ExampleWidget } from '../interactive/ExampleWidget'
import { QuizOverview, QuizSet } from '../quiz/Quiz'
import { Callout, Def, Example, Tip, Warn } from './Callout'
import { Compare, CompareItem } from './Compare'
import { Diagram } from './Diagram'
import { Figure } from './Figure'
import { Ans, PracticeIntro, Q } from './Question'
import { Solution } from './Solution'

/**
 * Components every chapter's MDX can use without importing them.
 * Register new shared components (and every new widget) here.
 */
export const mdxComponents: MDXComponents = {
  // content boxes
  Callout,
  Def,
  Example,
  Warn,
  Tip,
  Solution,
  Compare,
  CompareItem,
  Figure,
  Diagram,
  // practice
  Q,
  Ans,
  PracticeIntro,
  QuizOverview,
  QuizSet,
  // widgets
  ExampleWidget,
}
