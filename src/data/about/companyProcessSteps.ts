// src/data/about/companyProcessSteps.ts
import {
  Globe,
  LayoutTemplate,
  MessageSquare,
  Rocket,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface CompanyProcessStep {
  readonly id: string;
  readonly stepNumber: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
  /** Ułamek trasy (0..1) na prostej od (84, 198) do (1156, 26) */
  readonly progressAt: number;
  readonly chartX: number;
  readonly chartY: number;
}

export const COMPANY_PROCESS_STEPS: readonly CompanyProcessStep[] = [
  {
    id: 'step-talk',
    stepNumber: '01',
    badge: '0 zł • Start',
    title: 'Rozmowa o Twoich potrzebach',
    description:
      'Zaczynamy od rozmowy bez żargonu — bezpłatnie i bez zobowiązań.',
    icon: MessageSquare,
    progressAt: 0.2,
    chartX: 298.4,
    chartY: 163.6,
  },
  {
    id: 'step-design',
    stepNumber: '02',
    badge: '0 zł • Koszt czasu i planu',
    title: 'Uzgadnianie projektu i kosztów',
    description:
      'Wspólnie ustalamy układ strony, zakres oraz przejrzyste koszty przed startem.',
    icon: LayoutTemplate,
    progressAt: 0.4,
    chartX: 512.8,
    chartY: 129.2,
  },
  {
    id: 'step-prototype',
    stepNumber: '03',
    badge: 'Prototyp 0 zł',
    title: 'Strona prototypowa na darmowym serwerze',
    description:
      'Testujesz działający podgląd za darmo, zanim strona trafi na docelowy adres.',
    icon: Globe,
    progressAt: 0.6,
    chartX: 727.2,
    chartY: 94.8,
  },
  {
    id: 'step-launch',
    stepNumber: '04',
    badge: 'Domena, serwer i własność',
    title: 'Wdrożenie z własną domeną',
    description:
      'Publikujemy stronę z własną domeną i serwerem — witryna należy w 100% do Ciebie.',
    icon: Rocket,
    progressAt: 0.8,
    chartX: 941.6,
    chartY: 60.4,
  },
] as const;