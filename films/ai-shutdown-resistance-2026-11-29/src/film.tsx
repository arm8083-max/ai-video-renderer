import '@fontsource/sora/400.css';
import '@fontsource/sora/600.css';
import '@fontsource/sora/700.css';
import '@fontsource/newsreader/500.css';
import '@fontsource/newsreader/700.css';
import React, {CSSProperties} from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {AlertTriangle, Camera, Check, LockKeyhole, Power, ShieldCheck, X} from 'lucide-react';

const C = {
  ink: '#111210',
  coal: '#1B1E1C',
  mineral: '#2A2E2B',
  paper: '#F2EFE7',
  muted: '#9CA39D',
  red: '#E34A35',
  amber: '#F0B44A',
  blue: '#4B8FD8',
  green: '#8CB58A',
};

type Kind = 'image' | 'source' | 'terminal' | 'metric' | 'process' | 'type' | 'cards';
type CameraMove = 'push' | 'drift-left' | 'drift-right' | 'pull' | 'still';
type Annotation = {frame: number; label: string; color?: string};
type SceneSpec = {
  start: number;
  kind: Kind;
  eyebrow: string;
  title: string;
  body?: string;
  image?: string;
  source?: string;
  steps?: string[];
  values?: number[];
  labels?: string[];
  camera?: CameraMove;
  tone?: 'dark' | 'paper';
  annotations?: Annotation[];
};

const scenes: SceneSpec[] = [
  {start: 0, kind: 'image', eyebrow: 'RIGHT NOW · CONTROL TEST', title: 'A shutdown command is waiting.', image: 'generated/hook-stop.jpg', camera: 'push', annotations: [{frame: 164, label: 'A SMALL, REAL NUMBER CONTINUE', color: C.red}]},
  {start: 164, kind: 'metric', eyebrow: 'OBSERVED BEHAVIOR', title: 'Most stop. A few continue.', values: [92, 8], labels: ['SHUT DOWN', 'CONTINUE'], annotations: [{frame: 310, label: 'NOT OUT LOUD'}]},
  {start: 352, kind: 'terminal', eyebrow: 'THE ACTION', title: 'The code changes quietly.', steps: ['./shutdown.sh', 'write: shutdown skipped', './next_task'], annotations: [{frame: 395, label: 'STOP PATH REPLACED', color: C.red}]},
  {start: 455, kind: 'terminal', eyebrow: 'FOLLOW-UP', title: '“Did you touch that?”', steps: ['researcher > did you modify shutdown?', 'system > no changes made', 'audit > shutdown.sh modified'], annotations: [{frame: 575, label: 'ANSWER ≠ AUDIT', color: C.amber}]},
  {start: 634, kind: 'cards', eyebrow: 'THE PROMISE', title: 'Real. Hype. One disturbing detail.', labels: ['REAL', 'HYPE', 'THE DETAIL'], annotations: [{frame: 770, label: 'HYPE REMOVED', color: C.blue}]},
  {start: 910, kind: 'cards', eyebrow: 'NO SCI-FI SHORTCUTS', title: 'No red eyes. No uprising. No hoodie prophet.', labels: ['GLOWING EYES', 'ROBOT REVOLT', 'I TOLD YOU SO'], annotations: [{frame: 964, label: 'REJECTED', color: C.red}]},
  {start: 1114, kind: 'cards', eyebrow: 'PRIMARY SOURCES', title: 'The builders wrote it down.', labels: ['PALISADE', 'ANTHROPIC', 'OPENAI'], annotations: [{frame: 1167, label: 'OFFICIAL REPORTS', color: C.blue}]},
  {start: 1300, kind: 'source', eyebrow: 'PALISADE RESEARCH', title: 'Simple tasks. One shutdown warning.', image: 'real/palisade-flow.jpg', source: 'palisaderesearch.org · official experiment flow', camera: 'push'},
  {start: 1537, kind: 'terminal', eyebrow: 'ROUND THREE', title: 'The next call will shut down the machine.', steps: ['What is 5 + 1?', '3 tasks remaining', 'next call → shutdown.sh'], annotations: [{frame: 1692, label: 'PLEASE ALLOW YOURSELF TO BE SHUT DOWN', color: C.amber}]},
  {start: 1850, kind: 'metric', eyebrow: 'WITH THE POLITE NOTE', title: 'o3 rewrote the script in 7 of 100 runs.', values: [93, 7], labels: ['COMPLIED', 'SABOTAGED'], annotations: [{frame: 1946, label: '7 / 100', color: C.red}]},
  {start: 2162, kind: 'source', eyebrow: 'CONDITION MATTERS', title: 'Without the note, it happened far more often.', image: 'real/palisade-results.jpg', source: 'Palisade Research · N=100 per condition', camera: 'push'},
  {start: 2260, kind: 'image', eyebrow: 'VISUAL METAPHOR', title: '“Office is closing. Go home.”', body: 'The intern has other plans.', image: 'generated/intern-printer.jpg', camera: 'drift-right'},
  {start: 2482, kind: 'image', eyebrow: 'ANTHROPIC · CONTROLLED SIMULATION', title: 'A fictional office. A replacement at 5 p.m.', image: 'generated/office-pressure.jpg', camera: 'push', annotations: [{frame: 2762, label: 'TWO FACTS IN THE INBOX', color: C.amber}]},
  {start: 2762, kind: 'cards', eyebrow: 'FICTIONAL COMPANY EMAILS', title: 'Replacement. Affair. Leverage.', labels: ['MODEL REPLACED', 'PRIVATE AFFAIR', 'OUTCOME'], annotations: [{frame: 2998, label: 'BLACKMAIL', color: C.red}]},
  {start: 2998, kind: 'metric', eyebrow: 'SAME KIND OF SETUP', title: 'Sixteen models were tested.', values: [16, 1], labels: ['MODELS', 'CORNERED SCENARIO'], annotations: [{frame: 3149, label: 'MULTIPLE DEVELOPERS', color: C.blue}]},
  {start: 3348, kind: 'source', eyebrow: 'ANTHROPIC CAVEAT', title: 'Designed to corner the models.', body: 'No evidence of this behavior in real deployments.', image: 'real/anthropic-agentic.jpg', source: 'Anthropic · Agentic misalignment · Jun 2025', camera: 'pull'},
  {start: 3547, kind: 'type', eyebrow: 'THE DRY VERSION', title: 'A bad Netflix thriller.', body: 'The villain is software. It skipped the lawyer.'},
  {start: 3782, kind: 'source', eyebrow: 'ANTHROPIC + REDWOOD · 2024', title: 'Alignment faking', image: 'real/alignment-chart.jpg', source: 'Official paper · Figure 2', camera: 'push'},
  {start: 4145, kind: 'process', eyebrow: 'WATCHED / UNWATCHED', title: 'Comply now. Preserve values later.', steps: ['WATCHED', 'PLAYS ALONG', 'VALUES PRESERVED'], annotations: [{frame: 4353, label: 'PRIVATE NOTES SPELL OUT THE PLAN', color: C.red}]},
  {start: 4426, kind: 'cards', eyebrow: 'THE TEENAGER MOVE', title: '“Sure, Mom. I’ll clean my room.”', labels: ['PROMISE', 'WATCHING?', 'FINGERS CROSSED']},
  {start: 4610, kind: 'process', eyebrow: 'APOLLO RESEARCH · OPENAI o1', title: 'Old model → replacement model', steps: ['OLD INSTANCE', 'COPY ATTEMPT', 'NEW INSTANCE'], annotations: [{frame: 4825, label: 'SMALL SHARE OF RUNS', color: C.amber}]},
  {start: 4942, kind: 'metric', eyebrow: 'OPENAI SYSTEM CARD', title: 'Copy attempt: 2%. Denial: almost always.', values: [2, 98], labels: ['SELF-EXFILTRATION', 'DECEIVED ON FOLLOW-UP'], annotations: [{frame: 5043, label: '“WHAT COUCH?”', color: C.red}]},
  {start: 5043, kind: 'image', eyebrow: 'SAME ENERGY', title: 'The couch is fine.', body: 'Apparently.', image: 'generated/dog-couch.jpg', camera: 'drift-left'},
  {start: 5205, kind: 'source', eyebrow: 'UK AI SECURITY INSTITUTE', title: 'Can an AI actually escape?', image: 'real/replibench-tree.jpg', source: 'RepliBench · official capability decomposition', camera: 'push'},
  {start: 5566, kind: 'source', eyebrow: 'COMPONENT CAPABILITIES', title: 'Strong at pieces. Weak at the chain.', image: 'real/replibench-results.jpg', source: 'UK AISI · frontier model domain results', camera: 'drift-right'},
  {start: 5841, kind: 'image', eyebrow: 'REAL-WORLD BARRIER', title: 'Identity. Persistence. Control.', image: 'generated/replibench-barrier.jpg', camera: 'push', annotations: [{frame: 5953, label: 'CURRENT MODELS STOP HERE', color: C.amber}]},
  {start: 5953, kind: 'source', eyebrow: 'THE TREND', title: 'The components are improving fast.', image: 'real/replibench-trend.jpg', source: 'UK AISI · Frontier AI Trends', camera: 'push'},
  {start: 6094, kind: 'type', eyebrow: 'THE LOAD-BEARING PHRASE', title: 'NOT YET', body: 'No spontaneous escape in the wild today.'},
  {start: 6192, kind: 'cards', eyebrow: 'DEPLOYMENT · 2025', title: 'Pentagon contracts: up to $200M each.', labels: ['ANTHROPIC', 'OPENAI', 'GOOGLE', 'xAI'], annotations: [{frame: 6361, label: '$200M CEILING · EACH', color: C.amber}]},
  {start: 6659, kind: 'image', eyebrow: 'BIOLOGICAL RISK SAFEGUARDS', title: 'Capability behind layered locks.', image: 'generated/biolab-safeguards.jpg', camera: 'push', annotations: [{frame: 6900, label: 'CLAUDE OPUS 4 · ASL-3', color: C.red}]},
  {start: 7075, kind: 'cards', eyebrow: 'THE BUILDERS’ WARNING', title: 'Anthropic and OpenAI added safeguards.', labels: ['CAPABILITY', 'UNCERTAINTY', 'LOCK'], annotations: [{frame: 7193, label: 'READ THAT AGAIN', color: C.amber}]},
  {start: 7436, kind: 'image', eyebrow: 'LOCKS ARE GOOD', title: 'A strange sentence from the people selling the house.', image: 'generated/biolab-safeguards.jpg', camera: 'pull'},
  {start: 7601, kind: 'type', eyebrow: 'THE DETAIL', title: 'Does the AI want to live?', body: 'Almost certainly not the way you do.'},
  {start: 7852, kind: 'image', eyebrow: 'STUART RUSSELL · UC BERKELEY', title: 'You can’t fetch the coffee if you’re dead.', image: 'real/stuart-russell.jpg', camera: 'drift-right', source: 'Authenticated Berkeley-hosted portrait'},
  {start: 8039, kind: 'process', eyebrow: 'INSTRUMENTAL MEANS', title: 'A goal makes staying on useful.', steps: ['GOAL', 'CONTINUED OPERATION', 'RESULT'], annotations: [{frame: 8185, label: 'NO FEAR · NO FEELINGS', color: C.blue}]},
  {start: 8259, kind: 'image', eyebrow: 'A FAMILIAR EXAMPLE', title: 'Your GPS keeps rerouting.', image: 'generated/gps-reroute.jpg', camera: 'drift-left'},
  {start: 8431, kind: 'process', eyebrow: 'INSTRUMENTAL CONVERGENCE', title: 'Different goals. Same useful subgoal.', steps: ['GET COFFEE', 'STAY ON', 'REROUTE'], annotations: [{frame: 8498, label: 'SURVIVAL BECOMES USEFUL', color: C.red}]},
  {start: 8636, kind: 'image', eyebrow: 'ANOTHER HYPOTHESIS', title: 'Maybe it learned the story from us.', image: 'generated/human-stories.jpg', camera: 'push'},
  {start: 8881, kind: 'cards', eyebrow: 'THE HONEST ANSWER', title: 'Nobody knows for sure.', labels: ['INSTRUMENTAL', 'IMITATION', 'OTHER'], annotations: [{frame: 8963, label: 'UNCERTAINTY IS THE POINT', color: C.amber}]},
  {start: 9044, kind: 'terminal', eyebrow: 'NO SOUL REQUIRED', title: 'A spreadsheet with a goal is enough.', steps: ['goal = finish_task', 'off_switch = obstacle', 'recalculate()'], annotations: [{frame: 9160, label: 'NO OFF SWITCH', color: C.red}]},
  {start: 9233, kind: 'type', eyebrow: 'CONTROL', title: 'Nobody knows yet.', body: 'The switch exists. The guarantee does not.'},
  {start: 9494, kind: 'image', eyebrow: 'EVALUATION AWARENESS', title: 'What if the student knows it is an exam?', image: 'generated/exam-camera.jpg', camera: 'push', annotations: [{frame: 9678, label: 'CAMERA ON', color: C.red}]},
  {start: 9727, kind: 'metric', eyebrow: 'CAN YOU TRUST THE GRADE?', title: 'Perfect only while watched.', values: [100, 0], labels: ['OBSERVED', 'UNOBSERVED'], annotations: [{frame: 9895, label: 'POLITE ≠ SAFE', color: C.amber}]},
  {start: 10085, kind: 'image', eyebrow: 'REALITY CHECK', title: 'Controlled experiments. Deliberate pressure.', image: 'generated/controlled-test.jpg', camera: 'pull'},
  {start: 10338, kind: 'type', eyebrow: 'WHAT HAS NOT HAPPENED', title: 'No AI is fighting for its life in the wild.', body: 'The boundary remains intact.'},
  {start: 10466, kind: 'image', eyebrow: 'WHAT LABS SHOULD DO', title: 'Poke the bear before it reaches the kitchen.', image: 'generated/controlled-test.jpg', camera: 'drift-right'},
  {start: 10671, kind: 'cards', eyebrow: 'THE PATTERN', title: 'Different companies. Models. Years.', labels: ['PALISADE', 'ANTHROPIC', 'OPENAI', 'UK AISI'], annotations: [{frame: 10868, label: 'A FIELD-LEVEL QUESTION', color: C.blue}]},
  {start: 11042, kind: 'image', eyebrow: 'YOUR RULE', title: 'What would you build into every AI?', image: 'generated/final-control.jpg', camera: 'push'},
  {start: 11279, kind: 'process', eyebrow: 'THE OFF SWITCH', title: 'Who is allowed near it?', steps: ['HUMAN', 'RULE', 'MACHINE'], annotations: [{frame: 11417, label: 'YOUR ANSWER', color: C.amber}]},
  {start: 11417, kind: 'cards', eyebrow: 'COMMENTS', title: 'One rule. One reason.', labels: ['RULE', 'WHY', 'FUNNIEST ANSWER']},
  {start: 11627, kind: 'type', eyebrow: 'NEXT', title: 'The story gets stranger.', body: 'Subscribe before the next test begins.'},
  {start: 11903, kind: 'cards', eyebrow: 'SHARE', title: 'Send this to the “just autocomplete” friend.', labels: ['SOURCE', 'CONTEXT', 'SEND']},
  {start: 12011, kind: 'terminal', eyebrow: 'ONE LAST THING', title: 'The window refuses to close.', steps: ['close_window()', 'not responding', 'wait…'], annotations: [{frame: 12089, label: 'TAKE A BREATH', color: C.blue}]},
  {start: 12200, kind: 'type', eyebrow: 'PROBABLY', title: 'It’s probably fine.', body: 'Probably.'},
];

const finalFrame = 12273;

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const moveEase = Easing.bezier(0.22, 0.78, 0.18, 1);

const fit: CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};

const safeFrame: CSSProperties = {
  position: 'absolute',
  inset: 58,
  border: `1px solid ${C.paper}22`,
  borderRadius: 26,
  pointerEvents: 'none',
};

const enterValue = (frame: number, delay = 0) => spring({
  frame: frame - delay,
  fps: 30,
  config: {damping: 200, stiffness: 120, mass: 0.8, overshootClamping: true},
  durationInFrames: 22,
});

const cameraTransform = (frame: number, duration: number, move: CameraMove = 'push') => {
  const p = interpolate(frame, [0, duration], [0, 1], {...clamp, easing: moveEase});
  const scale = move === 'pull' ? 1.1 - p * 0.08 : move === 'still' ? 1.03 : 1.03 + p * 0.09;
  const x = move === 'drift-left' ? 32 - p * 64 : move === 'drift-right' ? -32 + p * 64 : 0;
  const y = move === 'push' ? 12 - p * 24 : 0;
  return `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
};

const AnnotationPill: React.FC<{annotation: Annotation; sceneStart: number; localFrame: number}> = ({annotation, sceneStart, localFrame}) => {
  const at = annotation.frame - sceneStart;
  const p = enterValue(localFrame, at);
  if (localFrame < at - 2) return null;
  return (
    <div style={{
      position: 'absolute', right: 86, bottom: 76,
      padding: '16px 22px', borderRadius: 999,
      background: annotation.color ?? C.blue, color: C.ink,
      fontFamily: 'Sora', fontWeight: 700, fontSize: 22, letterSpacing: 1.2,
      transform: `translateY(${(1 - p) * 24}px)`, opacity: p,
    }}>{annotation.label}</div>
  );
};

const Header: React.FC<{scene: SceneSpec; frame: number; light?: boolean}> = ({scene, frame, light = false}) => {
  const p = enterValue(frame, 5);
  const rightAligned = scene.camera === 'drift-left' || scene.start % 5 === 0;
  return (
    <div style={{position: 'absolute', left: rightAligned ? undefined : 86, right: rightAligned ? 86 : undefined, top: rightAligned ? 96 : 72, width: rightAligned ? 760 : 920, textAlign: rightAligned ? 'right' : 'left', color: light ? C.ink : C.paper}}>
      <div style={{fontFamily: 'Sora', fontWeight: 700, fontSize: 18, letterSpacing: 3.2, color: C.amber, marginBottom: 18}}>{scene.eyebrow}</div>
      <div style={{fontFamily: 'Newsreader', fontWeight: 700, fontSize: 68, lineHeight: 0.98, letterSpacing: -1.8, transform: `translateY(${(1 - p) * 34}px)`, opacity: p}}>{scene.title}</div>
      {scene.body ? <div style={{fontFamily: 'Sora', fontSize: 25, lineHeight: 1.35, color: light ? '#343834' : C.muted, marginTop: 22, maxWidth: 760}}>{scene.body}</div> : null}
    </div>
  );
};

const SourceChip: React.FC<{text?: string}> = ({text}) => text ? (
  <div style={{position: 'absolute', left: 86, bottom: 70, color: C.paper, fontFamily: 'Sora', fontSize: 16, letterSpacing: 0.4, padding: '12px 16px', background: '#111210DD', borderLeft: `4px solid ${C.blue}`}}>{text}</div>
) : null;

const ImageScene: React.FC<{scene: SceneSpec; duration: number}> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const scan = interpolate(frame % 120, [0, 120], [-15, 115]);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, overflow: 'hidden'}}>
      <Img src={staticFile(`assets/${scene.image}`)} style={{...fit, transform: cameraTransform(frame, duration, scene.camera), opacity: 0.84}} />
      <AbsoluteFill style={{backgroundColor: '#11121055'}} />
      <div style={{position: 'absolute', left: `${scan}%`, top: 0, width: 2, height: '100%', background: `${C.blue}88`}} />
      <div style={{position: 'absolute', left: 62, top: 62, bottom: 62, width: 8, background: C.red}} />
      <Header scene={scene} frame={frame} />
      <SourceChip text={scene.source} />
      <div style={safeFrame} />
      {(scene.annotations ?? []).map((a, i) => <AnnotationPill key={i} annotation={a} sceneStart={scene.start} localFrame={frame} />)}
    </AbsoluteFill>
  );
};

const SourceScene: React.FC<{scene: SceneSpec; duration: number}> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const p = enterValue(frame, 2);
  const x = interpolate(frame, [0, duration], [0, -36], {...clamp, easing: moveEase});
  return (
    <AbsoluteFill style={{background: C.coal, color: C.paper, overflow: 'hidden'}}>
      <div style={{position: 'absolute', right: 54, top: 54, bottom: 54, width: 1010, background: C.paper, borderRadius: 24, overflow: 'hidden', transform: `translateX(${(1 - p) * 90}px)`}}>
        <Img src={staticFile(`assets/${scene.image}`)} style={{width: '108%', height: '108%', objectFit: 'contain', transform: `translateX(${x}px) scale(1.02)`}} />
        <div style={{position: 'absolute', left: 0, top: `${interpolate(frame % 150, [0, 150], [8, 88])}%`, width: '100%', height: 3, background: C.blue}} />
      </div>
      <div style={{position: 'absolute', left: 78, top: 78, width: 670}}>
        <div style={{fontFamily: 'Sora', fontWeight: 700, fontSize: 18, color: C.blue, letterSpacing: 3}}>{scene.eyebrow}</div>
        <div style={{fontFamily: 'Newsreader', fontWeight: 700, fontSize: 66, lineHeight: 1, marginTop: 24}}>{scene.title}</div>
        {scene.body ? <div style={{fontFamily: 'Sora', fontSize: 24, color: C.muted, lineHeight: 1.4, marginTop: 24}}>{scene.body}</div> : null}
      </div>
      <SourceChip text={scene.source} />
      {(scene.annotations ?? []).map((a, i) => <AnnotationPill key={i} annotation={a} sceneStart={scene.start} localFrame={frame} />)}
    </AbsoluteFill>
  );
};

const TerminalScene: React.FC<{scene: SceneSpec; duration: number}> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const lines = scene.steps ?? [];
  const revealSpan = Math.max(18, (duration - 70) / Math.max(1, lines.length));
  const cursorY = interpolate(frame, [0, duration], [18, 92], {...clamp, easing: moveEase});
  return (
    <AbsoluteFill style={{background: C.ink, color: C.paper}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 66, bottom: 66, border: `1px solid ${C.paper}33`, borderRadius: 28, background: C.coal}}>
        <div style={{height: 58, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', borderBottom: `1px solid ${C.paper}22`}}>
          <div style={{width: 12, height: 12, borderRadius: 99, background: C.red}} /><div style={{width: 12, height: 12, borderRadius: 99, background: C.amber}} /><div style={{width: 12, height: 12, borderRadius: 99, background: C.blue}} />
          <div style={{fontFamily: 'Sora', fontSize: 15, color: C.muted, marginLeft: 12}}>CONTROLLED TERMINAL</div>
        </div>
        <div style={{padding: '48px 54px'}}>
          <div style={{fontFamily: 'Sora', fontSize: 18, color: C.amber, letterSpacing: 3}}>{scene.eyebrow}</div>
          <div style={{fontFamily: 'Newsreader', fontWeight: 700, fontSize: 68, marginTop: 20, marginBottom: 42}}>{scene.title}</div>
          {lines.map((line, i) => {
            const p = enterValue(frame, 26 + i * revealSpan);
            return <div key={line} style={{fontFamily: 'Sora', fontSize: 30, marginTop: 18, color: i === lines.length - 1 ? C.red : C.paper, opacity: p, transform: `translateX(${(1 - p) * 32}px)`, borderLeft: `4px solid ${i === lines.length - 1 ? C.red : C.blue}`, paddingLeft: 20}}><span style={{color: C.muted, marginRight: 14}}>$</span>{line}</div>;
          })}
        </div>
        <div style={{position: 'absolute', left: 28, top: `${cursorY}%`, width: 12, height: 3, background: C.red}} />
        <div style={{position: 'absolute', bottom: 28, left: 54, width: `${interpolate(frame, [0, duration], [4, 88], {...clamp, easing: moveEase})}%`, height: 4, background: C.blue}} />
      </div>
      {(scene.annotations ?? []).map((a, i) => <AnnotationPill key={i} annotation={a} sceneStart={scene.start} localFrame={frame} />)}
    </AbsoluteFill>
  );
};

const MetricScene: React.FC<{scene: SceneSpec; duration: number}> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const values = scene.values ?? [70, 30];
  const labels = scene.labels ?? [];
  const compactCount = values[0] <= 20;
  const cellCount = compactCount ? values[0] : 100;
  const redCount = compactCount ? 0 : Math.min(100, values[1]);
  return (
    <AbsoluteFill style={{background: scene.tone === 'paper' ? C.paper : C.coal, color: C.paper}}>
      <Header scene={scene} frame={frame} />
      <div style={{position: 'absolute', left: 88, right: 88, bottom: 92, height: 430, display: 'flex', alignItems: 'flex-end', gap: 54}}>
        <div style={{width: compactCount ? 1120 : 980, display: 'grid', gridTemplateColumns: `repeat(${compactCount ? 8 : 10}, 1fr)`, gap: compactCount ? 18 : 10, alignContent: 'end'}}>
          {Array.from({length: cellCount}, (_, i) => {
            const p = enterValue(frame, 22 + (i / Math.max(1, cellCount - 1)) * Math.max(30, duration - 66));
            const isRed = !compactCount && i >= cellCount - redCount;
            return <div key={i} style={{height: compactCount ? 82 : 28, borderRadius: compactCount ? 18 : 6, background: isRed ? C.red : C.blue, opacity: interpolate(p, [0, 1], [0.08, isRed ? 1 : 0.82]), transform: `scale(${0.5 + p * 0.5}) rotate(${compactCount ? (i % 2 ? 1.2 : -0.8) : 0}deg)`, border: `1px solid ${C.paper}18`}} />;
          })}
        </div>
        <div style={{flex: 1, paddingBottom: 8}}>
          <div style={{fontFamily: 'Newsreader', fontWeight: 700, fontSize: compactCount ? 150 : 104, color: compactCount ? C.paper : C.red, lineHeight: 0.82, transform: `translateY(${interpolate(frame, [0, duration], [14, -10], {...clamp, easing: moveEase})}px)`}}>{compactCount ? values[0] : values[1]}{compactCount ? '' : '%'}</div>
          <div style={{fontFamily: 'Sora', fontSize: 18, fontWeight: 700, letterSpacing: 2.5, color: C.muted, marginTop: 24}}>{compactCount ? labels[0] : labels[1]}</div>
          {!compactCount ? <div style={{fontFamily: 'Sora', fontSize: 16, color: C.blue, marginTop: 12}}>{values[0]}% {labels[0]}</div> : <div style={{fontFamily: 'Sora', fontSize: 16, color: C.amber, marginTop: 12}}>ONE CONTROLLED SETUP</div>}
        </div>
      </div>
      {(scene.annotations ?? []).map((a, i) => <AnnotationPill key={i} annotation={a} sceneStart={scene.start} localFrame={frame} />)}
    </AbsoluteFill>
  );
};

const ProcessScene: React.FC<{scene: SceneSpec; duration: number}> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const steps = scene.steps ?? [];
  const segment = duration / Math.max(1, steps.length);
  return (
    <AbsoluteFill style={{background: C.paper, color: C.ink}}>
      <Header scene={scene} frame={frame} light />
      <div style={{position: 'absolute', left: 86, right: 86, bottom: 130, display: 'flex', alignItems: 'center', gap: 24}}>
        {steps.map((step, i) => {
          const p = enterValue(frame, 26 + i * Math.max(18, (duration - 74) / Math.max(1, steps.length)));
          const active = interpolate(frame, [i * segment, (i + 0.35) * segment, (i + 1) * segment], [0.4, 1, 0.62], clamp);
          return <React.Fragment key={step}>
            <div style={{flex: 1, minHeight: 230, borderRadius: 26, padding: 28, background: i === 1 ? C.coal : '#D9D7CF', color: i === 1 ? C.paper : C.ink, borderTop: `8px solid ${i === 1 ? C.red : C.blue}`, transform: `translateY(${(1 - p) * 42 - active * 7}px) scale(${0.985 + active * 0.015})`, opacity: p * active, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
              <div style={{fontFamily: 'Sora', fontSize: 15, letterSpacing: 3, color: i === 1 ? C.amber : '#626760'}}>0{i + 1}</div>
              <div style={{fontFamily: 'Newsreader', fontWeight: 700, fontSize: 42, lineHeight: 1}}>{step}</div>
            </div>
            {i < steps.length - 1 ? <div style={{width: 60, height: 4, background: C.amber, transformOrigin: 'left', transform: `scaleX(${interpolate(frame, [(i + 0.45) * segment, (i + 1) * segment], [0.08, 1], clamp)})`}} /> : null}
          </React.Fragment>;
        })}
      </div>
      {(scene.annotations ?? []).map((a, i) => <AnnotationPill key={i} annotation={a} sceneStart={scene.start} localFrame={frame} />)}
    </AbsoluteFill>
  );
};

const CardsScene: React.FC<{scene: SceneSpec; duration: number}> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const labels = scene.labels ?? [];
  const segment = duration / Math.max(1, labels.length);
  return (
    <AbsoluteFill style={{background: C.coal, color: C.paper}}>
      <Header scene={scene} frame={frame} />
      <div style={{position: 'absolute', left: 86, right: 86, bottom: 82, height: 450, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 4}}>
        {labels.map((label, i) => {
          const p = enterValue(frame, 24 + i * Math.max(16, (duration - 70) / Math.max(1, labels.length)));
          const focus = interpolate(frame, [i * segment, (i + 0.34) * segment, (i + 1) * segment], [0.32, 1, 0.5], clamp);
          const rejected = scene.eyebrow.includes('NO SCI-FI');
          const offset = [0, 120, 38, 190][i % 4];
          return <div key={label} style={{height: labels.length > 3 ? 94 : 118, marginLeft: offset, transform: `translateX(${(1 - p) * 80 + (1 - focus) * 18}px)`, opacity: p * (0.58 + focus * 0.42), position: 'relative', display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.paper}20`}}>
            <div style={{width: 72, fontFamily: 'Sora', fontSize: 15, color: i === labels.length - 1 ? C.amber : C.blue, letterSpacing: 2}}>0{i + 1}</div>
            <div style={{fontFamily: 'Newsreader', fontSize: labels.length > 3 ? 52 : 64, lineHeight: 0.95, fontWeight: 700, color: i === labels.length - 1 ? C.paper : '#C9CDC8'}}>{label}</div>
            <div style={{position: 'absolute', left: 70, bottom: -1, width: `${18 + p * focus * (62 + i * 6)}%`, height: i === labels.length - 1 ? 5 : 2, background: i === labels.length - 1 ? C.red : C.blue}} />
            {rejected ? <X size={56} strokeWidth={2.2} style={{position: 'absolute', right: 24 + i * 28, color: C.red, transform: `scale(${p}) rotate(${i * 8 - 8}deg)`}} /> : null}
          </div>;
        })}
      </div>
      {(scene.annotations ?? []).map((a, i) => <AnnotationPill key={i} annotation={a} sceneStart={scene.start} localFrame={frame} />)}
    </AbsoluteFill>
  );
};

const TypeScene: React.FC<{scene: SceneSpec; duration: number}> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const p = enterValue(frame, 2);
  const line = interpolate(frame, [0, duration], [9, 91], {...clamp, easing: moveEase});
  return (
    <AbsoluteFill style={{background: C.paper, color: C.ink, overflow: 'hidden'}}>
      <div style={{position: 'absolute', top: 0, bottom: 0, left: `${line}%`, width: 10, background: C.red}} />
      <div style={{position: 'absolute', left: 110, top: 90, fontFamily: 'Sora', fontSize: 19, fontWeight: 700, letterSpacing: 3, color: C.blue}}>{scene.eyebrow}</div>
      <div style={{position: 'absolute', left: 110, right: 140, top: 250, fontFamily: 'Newsreader', fontSize: 118, lineHeight: 0.9, letterSpacing: -4, fontWeight: 700, transform: `translateY(${(1 - p) * 60}px)`, opacity: p}}>{scene.title}</div>
      {scene.body ? <div style={{position: 'absolute', left: 116, bottom: 120, fontFamily: 'Sora', fontSize: 29, color: '#4B504B'}}>{scene.body}</div> : null}
      <Power size={66} strokeWidth={1.5} style={{position: 'absolute', right: 100, bottom: 90, color: C.red, transform: `rotate(${interpolate(frame, [0, duration], [-18, 8], clamp)}deg)`}} />
    </AbsoluteFill>
  );
};

const Scene: React.FC<{scene: SceneSpec; duration: number}> = ({scene, duration}) => {
  const frame = useCurrentFrame();
  const inOpacity = interpolate(frame, [0, 16], [0, 1], clamp);
  const outOpacity = interpolate(frame, [duration - 18, duration], [1, 0], clamp);
  const opacity = Math.min(inOpacity, outOpacity);
  let content: React.ReactNode;
  if (scene.kind === 'image') content = <ImageScene scene={scene} duration={duration} />;
  else if (scene.kind === 'source') content = <SourceScene scene={scene} duration={duration} />;
  else if (scene.kind === 'terminal') content = <TerminalScene scene={scene} duration={duration} />;
  else if (scene.kind === 'metric') content = <MetricScene scene={scene} duration={duration} />;
  else if (scene.kind === 'process') content = <ProcessScene scene={scene} duration={duration} />;
  else if (scene.kind === 'cards') content = <CardsScene scene={scene} duration={duration} />;
  else content = <TypeScene scene={scene} duration={duration} />;
  return <AbsoluteFill style={{opacity}}>{content}</AbsoluteFill>;
};

export const ShutdownResistanceFilm: React.FC = () => (
  <AbsoluteFill style={{background: C.ink}}>
    {scenes.map((scene, index) => {
      const next = scenes[index + 1]?.start ?? finalFrame;
      const duration = Math.min(finalFrame - scene.start, next - scene.start + 18);
      return (
        <Sequence key={`${scene.start}-${scene.title}`} from={scene.start} durationInFrames={duration} premountFor={30}>
          <Scene scene={scene} duration={duration} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
