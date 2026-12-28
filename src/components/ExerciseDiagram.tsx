interface ExerciseDiagramProps {
  diagramKey: string | null;
}

const DIAGRAM_LABELS: Record<string, {caption: string; step1: string; step2: string}> = {
  rotatorCuff: {
    caption: 'Схема руху: Y → W (плечі опущені)',
    step1: '1. Руки вгору у формі Y',
    step2: '2. Лікті вниз у W, зведи лопатки',
  },
  wristLoad: {
    caption: 'Схема руху: м’які перекати на долонях',
    step1: '1. Похитування вперед-назад',
    step2: '2. Пальці вбік — перенос ваги',
  },
  deadBug: {
    caption: 'Схема руху: поперек притиснутий до підлоги',
    step1: '1. Старт: коліна 90°, руки вгору',
    step2: '2. Протилежні рука й нога вниз',
  },
  bridge: {
    caption: 'Схема руху: пряма лінія плечі–таз–коліна',
    step1: '1. Старт: стопи на підлозі',
    step2: '2. Таз угору, стисни сідниці (2 с)',
  },
  wheel: {
    caption: 'Схема руху: без прогину в попереку',
    step1: '1. Старт на колінах, спина рівна',
    step2: '2. Короткий прокат уперед і назад',
  },
  scapPull: {
    caption: 'Схема руху: лікті залишаються прямими',
    step1: '1. Плечі розслаблені вгорі',
    step2: '2. Опусти плечі й зведи лопатки',
  },
  plankJump: {
    caption: 'Схема руху: обидві ноги одночасно',
    step1: '1. Упор лежачи на прямих руках',
    step2: '2. Стрибок ногами до грудей і назад',
  },
  seatedRow: {
    caption: 'Схема руху: резинка на середині стоп',
    step1: '1. Спина рівна, руки вперед',
    step2: '2. Тягни лікті до нижніх ребер',
  },
  bandPull: {
    caption: 'Схема руху: тяга резинки зверху до грудей',
    step1: '1. Руки вгорі, легкий натяг',
    step2: '2. Тягни лікті вниз до боків',
  },
  anklePrep: {
    caption: 'Схема руху: п’ята не відривається',
    step1: '1. Коліно плавно вперед над носком',
    step2: '2. Плавні підйоми на носки',
  },
  chest: {
    caption: 'Схема руху: розкриття грудної клітки',
    step1: '1. Руки перед собою',
    step2: '2. Розведи руки вбік, зведи лопатки',
  },
  plankSteps: {
    caption: 'Схема руху: таз нерухомий',
    step1: '1. Упор лежачи, корпус рівний',
    step2: '2. Крок ногою вбік і повернення',
  },
};

export function resolveDiagramKey(helpKey: string | null, exerciseName: string): string | null {
  const n = exerciseName.toLowerCase();
  if (helpKey === 'prep-rotatorCuff' || n.includes('ротатори плеча') || n.includes('y-w')) {
    return 'rotatorCuff';
  }
  if (helpKey === 'prep-wristLoad' || n.includes('кистей і ліктів в упорі')) {
    return 'wristLoad';
  }
  if (helpKey === 'deadBug' || helpKey === 'prep-core' || n.includes('мертвий жук')) {
    return 'deadBug';
  }
  if (
    helpKey === 'bridge' ||
    helpKey === 'prep-gluteBridgePrep' ||
    n.includes('сідничний міст') ||
    n.includes('активація сідниць')
  ) {
    return 'bridge';
  }
  if (helpKey === 'wheel' || n.includes('колесо')) {
    return 'wheel';
  }
  if (
    helpKey === 'scapPull' ||
    helpKey === 'wallScap' ||
    helpKey === 'prep-scap' ||
    helpKey === 'prep-wallScap' ||
    n.includes('лопаткові') ||
    n.includes('лопатки біля стіни')
  ) {
    return 'scapPull';
  }
  if (helpKey === 'plankJump' || n.includes('стрибки у планці')) {
    return 'plankJump';
  }
  if (helpKey === 'seatedRow' || helpKey === 'prep-rowPrep' || n.includes('тяга резинки сидячи')) {
    return 'seatedRow';
  }
  if (
    helpKey === 'bandPull' ||
    helpKey === 'prep-latPrep' ||
    n.includes('тяга резинки зверху') ||
    n.includes('тяга резинки до грудей')
  ) {
    return 'bandPull';
  }
  if (helpKey === 'prep-anklePrep' || n.includes('розігрів колін і гомілкостопів')) {
    return 'anklePrep';
  }
  if (helpKey === 'prep-chest' || n.includes('розкриття грудної клітки')) {
    return 'chest';
  }
  if (helpKey === 'prep-plank' || n.includes('планка з відведенням ніг')) {
    return 'plankSteps';
  }
  return null;
}

function DiagramSvg({diagramKey}: {diagramKey: string}) {
  const stroke = '#F2F6EB';
  const accent = '#CEFA42';
  const muted = '#5E6856';

  switch (diagramKey) {
    case 'rotatorCuff':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          {/* Panel 1: Y */}
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <circle cx="79" cy="36" r="8" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="79" y1="44" x2="79" y2="86" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="79" y1="86" x2="70" y2="108" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="79" y1="86" x2="88" y2="108" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          {/* Arms in Y */}
          <line x1="79" y1="54" x2="50" y2="24" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <line x1="79" y1="54" x2="108" y2="24" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <text x="16" y="24" fill={accent} fontSize="13" fontWeight="700">Y</text>

          {/* Arrow between panels */}
          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Panel 2: W */}
          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <circle cx="241" cy="36" r="8" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="241" y1="44" x2="241" y2="86" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="241" y1="86" x2="232" y2="108" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="241" y1="86" x2="250" y2="108" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          {/* Arms in W */}
          <polyline points="212,34 220,66 241,54 262,66 270,34" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Downward arrows on elbows */}
          <path d="M220 73 V82 M217 79 L220 82 L223 79" stroke={accent} strokeWidth="1.8" fill="none" />
          <path d="M262 73 V82 M259 79 L262 82 L265 79" stroke={accent} strokeWidth="1.8" fill="none" />
          <text x="178" y="24" fill={accent} fontSize="13" fontWeight="700">W</text>
        </svg>
      );

    case 'wristLoad':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          {/* Panel 1: Quadruped rocking forward/back */}
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="18" y1="96" x2="140" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="114" cy="48" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="56" y1="56" x2="104" y2="54" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          {/* Knees & shins */}
          <polyline points="56,56 54,94 34,94" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Arms + wrists highlighted */}
          <line x1="100" y1="54" x2="102" y2="94" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="102" cy="94" r="4" fill={accent} />
          {/* Forward-back arrow */}
          <path d="M84 36 H120 M88 33 L84 36 L88 39 M116 33 L120 36 L116 39" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Panel 2: Fingers out side-to-side */}
          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          {/* Top-down view of hands turned out */}
          <circle cx="214" cy="64" r="14" fill="none" stroke={stroke} strokeWidth="2" />
          <line x1="200" y1="58" x2="188" y2="52" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="200" y1="64" x2="186" y2="64" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="200" y1="70" x2="188" y2="76" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="268" cy="64" r="14" fill="none" stroke={stroke} strokeWidth="2" />
          <line x1="282" y1="58" x2="294" y2="52" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="282" y1="64" x2="296" y2="64" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="282" y1="70" x2="294" y2="76" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M222 34 H260 M226 31 L222 34 L226 37 M256 31 L260 34 L256 37" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'deadBug':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          {/* Panel 1: Start position */}
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="18" y1="96" x2="140" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="38" cy="84" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="46" y1="90" x2="94" y2="90" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          {/* Arms straight up */}
          <line x1="56" y1="90" x2="56" y2="44" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          {/* Legs 90 deg */}
          <polyline points="94,90 94,54 126,54" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Panel 2: Opposite arm + leg extended */}
          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="180" y1="96" x2="302" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="212" cy="84" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="220" y1="90" x2="262" y2="90" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          {/* Back pressed highlight */}
          <line x1="230" y1="96" x2="254" y2="96" stroke={accent} strokeWidth="3" />
          {/* One arm up, opposite arm back */}
          <line x1="228" y1="90" x2="228" y2="46" stroke={muted} strokeWidth="2" strokeLinecap="round" />
          <line x1="228" y1="90" x2="186" y2="76" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          {/* One leg 90, opposite leg straight */}
          <polyline points="262,90 262,56 286,56" fill="none" stroke={muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="262" y1="90" x2="304" y2="82" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'bridge':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="18" y1="96" x2="140" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="34" cy="86" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="42" y1="91" x2="88" y2="91" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <polyline points="88,91 108,62 126,94" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="180" y1="96" x2="302" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="196" cy="86" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          {/* Straight bridge line */}
          <line x1="206" y1="91" x2="274" y2="54" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="274" y1="54" x2="288" y2="94" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          {/* Upward arrow under hips */}
          <path d="M248 88 V72 M244 76 L248 72 L252 76" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'wheel':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="18" y1="96" x2="140" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="96" cy="42" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <polyline points="42,94 60,94 64,54 90,48" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="90" y1="48" x2="106" y2="86" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="108" cy="88" r="7" fill="none" stroke={accent} strokeWidth="2.5" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="180" y1="96" x2="302" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="268" cy="54" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <polyline points="184,94 202,94 256,58" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="256" y1="58" x2="290" y2="86" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="292" cy="88" r="7" fill="none" stroke={accent} strokeWidth="2.5" />
          <path d="M272 92 H284 M280 89 L284 92 L280 95" stroke={accent} strokeWidth="1.8" fill="none" />
        </svg>
      );

    case 'scapPull':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          {/* Panel 1: Relaxed shoulders up */}
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="24" y1="18" x2="134" y2="18" stroke={muted} strokeWidth="3" strokeLinecap="round" />
          <line x1="60" y1="18" x2="64" y2="56" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="98" y1="18" x2="94" y2="56" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="79" cy="50" r="8" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="64" y1="56" x2="94" y2="56" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="79" y1="58" x2="79" y2="104" stroke={stroke} strokeWidth="3" strokeLinecap="round" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Panel 2: Shoulders pulled DOWN, body rises, arms straight */}
          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="186" y1="18" x2="296" y2="18" stroke={muted} strokeWidth="3" strokeLinecap="round" />
          <line x1="222" y1="18" x2="226" y2="50" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="260" y1="18" x2="256" y2="50" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="241" cy="36" r="8" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="226" y1="50" x2="256" y2="50" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="241" y1="50" x2="241" y2="96" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M214 48 V60 M211 57 L214 60 L217 57" stroke={accent} strokeWidth="2" fill="none" />
          <path d="M268 48 V60 M265 57 L268 60 L271 57" stroke={accent} strokeWidth="2" fill="none" />
        </svg>
      );

    case 'plankJump':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="18" y1="96" x2="140" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="118" cy="52" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="30" y1="90" x2="108" y2="56" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="104" y1="58" x2="106" y2="94" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="180" y1="96" x2="302" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="276" cy="52" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="220" y1="54" x2="266" y2="56" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="262" y1="58" x2="264" y2="94" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          {/* Both knees tucked toward chest */}
          <polyline points="220,54 242,74 234,94" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M192 86 Q212 72 228 86" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      );

    case 'seatedRow':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="18" y1="96" x2="140" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="48" cy="36" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <polyline points="48,44 48,92 122,92" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="122" y1="92" x2="124" y2="78" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="48" y1="56" x2="90" y2="66" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="90" y1="66" x2="123" y2="84" stroke={accent} strokeWidth="2.5" strokeDasharray="4 2" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="180" y1="96" x2="302" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="212" cy="36" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <polyline points="212,44 212,92 286,92" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="286" y1="92" x2="288" y2="78" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          {/* Elbow pulled back to ribs */}
          <polyline points="212,56 196,74 226,76" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="226" y1="76" x2="287" y2="84" stroke={accent} strokeWidth="2.5" strokeDasharray="4 2" />
          <path d="M210 66 H194 M198 63 L194 66 L198 69" stroke={accent} strokeWidth="1.8" fill="none" />
        </svg>
      );

    case 'bandPull':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="30" y1="16" x2="128" y2="16" stroke={muted} strokeWidth="3" strokeLinecap="round" />
          <line x1="79" y1="16" x2="62" y2="38" stroke={accent} strokeWidth="2" strokeDasharray="4 2" />
          <line x1="79" y1="16" x2="96" y2="38" stroke={accent} strokeWidth="2" strokeDasharray="4 2" />
          <circle cx="79" cy="52" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="79" y1="60" x2="79" y2="104" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="79" y1="66" x2="62" y2="38" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="79" y1="66" x2="96" y2="38" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="192" y1="16" x2="290" y2="16" stroke={muted} strokeWidth="3" strokeLinecap="round" />
          <line x1="241" y1="16" x2="220" y2="66" stroke={accent} strokeWidth="2" strokeDasharray="4 2" />
          <line x1="241" y1="16" x2="262" y2="66" stroke={accent} strokeWidth="2" strokeDasharray="4 2" />
          <circle cx="241" cy="52" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="241" y1="60" x2="241" y2="104" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <polyline points="241,66 218,80 220,66" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="241,66 264,80 262,66" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'anklePrep':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="18" y1="98" x2="140" y2="98" stroke={muted} strokeWidth="2" />
          {/* Split stance knee driving forward over toe */}
          <polyline points="38,96 58,96 66,64 102,66 94,96 112,96" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="102" cy="66" r="4" fill={accent} />
          <path d="M90 52 H114 M110 49 L114 52 L110 55" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Calf raise */}
          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="180" y1="98" x2="302" y2="98" stroke={muted} strokeWidth="2" />
          <circle cx="241" cy="24" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="241" y1="32" x2="241" y2="66" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <polyline points="241,66 241,88 256,96" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M222 86 V68 M219 72 L222 68 L225 72" stroke={accent} strokeWidth="2" fill="none" />
        </svg>
      );

    case 'chest':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <circle cx="79" cy="30" r="8" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="79" y1="38" x2="79" y2="82" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="79" y1="82" x2="70" y2="106" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="79" y1="82" x2="88" y2="106" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="65" y1="54" x2="93" y2="54" stroke={accent} strokeWidth="3" strokeLinecap="round" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <circle cx="241" cy="30" r="8" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="241" y1="38" x2="241" y2="82" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="241" y1="82" x2="232" y2="106" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="241" y1="82" x2="250" y2="106" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="196" y1="54" x2="286" y2="54" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M196 42 H184 M188 39 L184 42 L188 45" stroke={accent} strokeWidth="1.8" fill="none" />
          <path d="M286 42 H298 M294 39 L298 42 L294 45" stroke={accent} strokeWidth="1.8" fill="none" />
        </svg>
      );

    case 'plankSteps':
      return (
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="6" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <line x1="18" y1="96" x2="140" y2="96" stroke={muted} strokeWidth="2" />
          <circle cx="118" cy="50" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="30" y1="92" x2="108" y2="54" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="104" y1="56" x2="106" y2="94" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />

          <path d="M156 60 H164 M161 56 L165 60 L161 64" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Top-down view showing leg step out */}
          <rect x="168" y="6" width="146" height="108" rx="10" fill="#111310" stroke="#2B3325" />
          <circle cx="282" cy="60" r="7" fill="none" stroke={stroke} strokeWidth="2.5" />
          <line x1="236" y1="60" x2="274" y2="60" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <line x1="194" y1="66" x2="236" y2="62" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="194" y1="34" x2="236" y2="58" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M194 56 Q186 44 194 36" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      );

    default:
      return null;
  }
}

export function ExerciseDiagram({diagramKey}: ExerciseDiagramProps) {
  if (!diagramKey || !DIAGRAM_LABELS[diagramKey]) return null;
  const meta = DIAGRAM_LABELS[diagramKey];

  return (
    <div className="rounded-xl border border-white/10 bg-[#141812] p-3 space-y-2">
      <p className="text-[11px] font-semibold text-[#CEFA42]">{meta.caption}</p>
      <DiagramSvg diagramKey={diagramKey} />
      <div className="grid grid-cols-2 gap-2 text-[11px] text-[#9FA995]">
        <span>{meta.step1}</span>
        <span>{meta.step2}</span>
      </div>
    </div>
  );
}
