/**
 * Multiple-choice questions for every chapter. Each chapter keeps its own list in
 * src/chapters/<folder>/mcq.ts; this file only gathers them for the Quiz component.
 */
import type { QuizSetData } from '../../components/quiz/Quiz'
import { mock } from '../01-mock/mcq'
import { design } from '../08-design/mcq'
import { testing } from '../09-testing/mcq'
import { ui } from '../10-ui/mcq'
import { deploy } from '../12-deploy/mcq'
import { architecture } from '../13-architecture/mcq'
import { security } from '../14-security/mcq'
import { devsecops } from '../15-devsecops/mcq'
import { maintenance } from '../16-maintenance/mcq'
import { scmSqa } from '../17-scm-sqa/mcq'
import { standards } from '../19-standards/mcq'

const data: QuizSetData[] = [design, testing, ui, deploy, security, devsecops, architecture, maintenance, scmSqa, standards, mock]
export default data
