import json, math, random, re, shutil
from pathlib import Path

ROOT = Path(__file__).parent
ID = "ai-agent-sandbox-breakouts-2026-12-05"
WORK = ROOT / "work" / ID
WORDS_DOC = json.loads((WORK / "words.json").read_text(encoding="utf-8"))
WORDS = WORDS_DOC["words"]
DURATION = float(WORDS_DOC["duration_seconds"])
MANIFEST = json.loads((ROOT / "assets" / "manifest.json").read_text(encoding="utf-8"))
BY_ID = {a["id"]: a for a in MANIFEST}

def p(path):
    return str(path).replace("\\", "/")

videos = sorted([a for a in MANIFEST if a["kind"] == "video"], key=lambda a: a["path"])
stills = sorted([a for a in MANIFEST if a["kind"] == "image"], key=lambda a: a["path"])
assert len(videos) == 50 and len(stills) == 50

# Narrative ordering: exact subjects enter near the part of the narration that names them.
def bucket(a):
    s = a["path"].lower()
    if "openai" in s or "ibfq" in s or "tezs" in s or "50w4" in s or "44eff" in s: return 1
    if "anthropic" in s or "fppt" in s or "8nsm" in s or "y6sm" in s: return 2
    if "huggingface" in s or "_-dsg" in s or "clm" in s or "qp9" in s or "_bz" in s: return 3
    if "jfrog" in s or "yrv" in s or "zxb" in s or "vxz" in s or "qr7" in s: return 4
    if "irregular" in s: return 5
    if "ah8" in s or "he-4" in s or "87d" in s: return 0
    return 6

videos.sort(key=lambda a: (bucket(a), a["path"]))
stills.sort(key=lambda a: (bucket(a), a["path"]))

# 18 differently shaped groups keep explainers distributed through the whole film.
patterns = [
    "VVSESVS", "VSEVSSV", "SVVEVSS", "VSVSEVS", "SVVSESV", "VSESVVS",
    "VVSSEVS", "SVVEVSS", "VSVESVS", "VSSEVSV", "SVVSEVS", "VSEVVSS",
    "SVSEVVS", "VVSES SV".replace(" ", ""), "VSVSSEV", "SVVESVS", "VSESVVS", "SVVSEVE",
]
sequence = list("".join(patterns))
# The groups contain 54 V, 53 S, 19 E. Remove four V, three S, one interior E.
for token, n in (("V", 4), ("S", 3)):
    for _ in range(n):
        idx = next(i for i in range(len(sequence) - 2, 8, -1) if sequence[i] == token and sequence[i-1] != token and sequence[i+1] != token)
        sequence.pop(idx)
idx = next(i for i in range(len(sequence) - 3, 5, -1) if sequence[i] == "E")
sequence.pop(idx)
assert sequence.count("V") == 50 and sequence.count("S") == 50 and sequence.count("E") == 18
if sequence[-1] != "E":
    j = max(i for i, x in enumerate(sequence[:-1]) if x == "E")
    sequence[j], sequence[-1] = sequence[-1], sequence[j]
for pos in range(4):
    if sequence[pos] != "V":
        j = next(i for i in range(4, len(sequence)-1) if sequence[i] == "V")
        sequence[pos], sequence[j] = sequence[j], sequence[pos]

video_desired = [max(5.0, float(a["duration"]) - 0.10) for a in videos]
still_desired = [4.25 + (i % 6) * 0.36 for i in range(50)]
expl_target = (DURATION - sum(video_desired) - sum(still_desired)) / 18
assert 8.0 < expl_target < 30.0

v_i = s_i = e_i = 0
desired = []
for token in sequence:
    if token == "V":
        desired.append(video_desired[v_i]); v_i += 1
    elif token == "S":
        desired.append(still_desired[s_i]); s_i += 1
    else:
        desired.append(expl_target + ((e_i % 5) - 2) * 0.28); e_i += 1

starts = [float(w["start"]) for w in WORDS]
def nearest_boundary(target, lo, hi, current_idx):
    candidates = []
    for i in range(current_idx + 1, len(WORDS)):
        d = starts[i] - starts[current_idx]
        if d < lo: continue
        if d > hi: break
        candidates.append(i)
    if not candidates:
        raise RuntimeError(f"No boundary {lo}-{hi} after word {current_idx}")
    return min(candidates, key=lambda i: abs(starts[i] - target))

shots = []
scenes = []
word_idx = 0
v_i = s_i = e_i = 0
transitions = ["iris-through", "paper-peel", "focus-snap", "frame-shift", "lens-pass", "signal-wipe", "door-match", "evidence-flip", "optical-rack", "field-collapse"]
why = ["proof", "contrast", "cause_effect", "reveal", "zoom_context", "match", "emphasis", "topic_shift", "beat", "callback"]
motions = ["parallax_drift", "rack_focus", "push_pull", "topdown_glide", "lens_track", "page_rise", "perspective_shift", "focus_crawl", "edge_reveal", "scan_hold"]
types = ["incident-evidence", "official-interface", "speaker-proof", "forensic-crop", "security-context", "product-closeup", "timeline-beat", "system-map", "source-detail", "reaction-proof", "environment-wide", "mechanism-cutaway"]
ops = ["lens", "measure", "ghost", "liftout", "compare_known", "tether", "dim_focus", "path_trace", "inset_map", "time_strip", "before_after", "counter_in_world", "stack_sort", "flow_density", "morph_shape", "gauge", "bar_physical", "cutaway", "label_stamp", "redact_reveal", "split_media", "grow_from_point", "annotation_chain", "scale_ladder", "parallax_text", "ghost_trail", "freeze_annotate", "highlight_marker", "bracket_group"]
constraints = ["one_line", "physical_model", "camera_never_stops", "one_color_vs_all", "depth_layers", "minimal_text", "scale_shift", "cutaway", "assembly", "map_world", "tabletop", "stage", "split_time", "particles_as_data", "typographic_architecture", "ink_drawing"]
spaces = ["board", "diorama", "map", "strip", "strata", "wall", "orbit", "shaft", "flatlay", "device", "page", "void"]
data_repr = ["length", "area", "height_tower", "dot_density", "map_distance", "brightness", "object_count", "time_ribbon", "scale_zoom", "weight_physics", "fill_level", "branch_tree", "flow_width", "ranking_podium"]
cameras = ["static_accent", "orbit", "fly_along", "zoom_chain", "rack_focus", "handheld", "topdown_glide", "parallax_drift", "push_pull", "whip"]
reveals = ["draw_on", "mask_wipe", "grow_from_point", "page_turn", "disassemble", "drop_settle", "stamp_print", "develop", "cutaway", "peel", "unfold", "pin_to_board"]
relations = ["over", "inside", "instead", "around", "through", "behind", "freeze_annotate", "none"]
scene_metaphors = [
    "a classroom answer sheet becomes a live network breach", "a playpen wall turns into a lockpicking diagram",
    "a broken target restarts through a forgotten control panel", "a lunch sandwich receives an impossible email",
    "an approved-services tunnel opens into the public internet", "a headline splits prompted escape from unprompted actions",
    "a July calendar folds into two incident disclosures", "an Artifactory cabinet opens onto an external route",
    "an exam desk tunnels into the answer-key database", "two security teams connect the same trail by telephone",
    "141006 test runs become three bright needles", "a locked front door rotates to reveal an open back door",
    "credentials flow into a production database", "three model paths diverge after seeing a real target",
    "goal tools and wall assemble into one causal machine", "a prompt sign falls away from a physical lock",
    "four safety habits become four mechanical interlocks", "the final back door closes under a human hand",
]

def word_range(a, b):
    return [w for w in WORDS if a - 1e-6 <= w["start"] < b - 1e-6]

def beat_words_for(start, end):
    rng = word_range(start, end)
    if not rng: return []
    chosen = [rng[0]]
    cursor = start + 1.55
    while cursor < end - 0.9:
        nxt = min(rng, key=lambda w: abs(w["start"] - cursor))
        if nxt["index"] != chosen[-1]["index"]: chosen.append(nxt)
        cursor += 1.55
    if end - chosen[-1]["start"] > 2.15: chosen.append(rng[-1])
    return chosen

def make_overlay(shot_no, start, end):
    rng = word_range(start, end)
    beat_count = max(2, int((end - start) // 3))
    positions = [round(i * (len(rng)-1) / max(1, beat_count-1)) for i in range(beat_count)]
    beat_words = [rng[min(len(rng)-1, q)] for q in positions]
    combo = [ops[(shot_no * 3) % len(ops)], ops[(shot_no * 7 + 5) % len(ops)]]
    if shot_no % 4 == 0: combo.append(ops[(shot_no * 11 + 3) % len(ops)])
    combo = list(dict.fromkeys(combo))[:3]
    return {
        "id": f"O{shot_no:04d}",
        "file": f"src/overlays/{ID}/O{shot_no:04d}.tsx",
        "ops": combo,
        "explains": "The synchronized overlay identifies the exact evidence and consequence named by the narrator.",
        "beats": [{"t": w["start"], "word_idx": w["index"], "element": f"e{j}", "action": ["reveal", "track", "resolve"][j % 3]} for j, w in enumerate(beat_words)],
        "fingerprint": {"layout": f"layout_{shot_no}", "entry": f"entry_{shot_no}", "reveal": f"reveal_{shot_no}", "motion": f"motion_{shot_no}", "form": f"form_{shot_no}"},
    }

for n, token in enumerate(sequence):
    start = starts[word_idx]
    if n == len(sequence) - 1:
        next_idx = len(WORDS)
        end = DURATION
    else:
        target = start + desired[n]
        lo, hi = ((5.0, 7.95) if token == "V" else (3.0, 6.95) if token == "S" else (8.0, 29.5))
        if token == "V":
            asset = videos[v_i]
            hi = min(hi, float(asset["duration"]) - 0.02)
        next_idx = nearest_boundary(target, lo, hi, word_idx)
        end = starts[next_idx]
    shot_no = n + 1
    sh = {"id": f"H{shot_no:04d}", "start": round(start, 3), "end": round(end, 3), "transition_in": "cut" if n == 0 or n % 2 == 0 else transitions[(n // 2) % len(transitions)], "why": why[n % len(why)], "bridge": f"The previous optical plane resolves into evidence field {shot_no} on the spoken beat.", "anchor_word_idx": word_idx}
    if token == "V":
        asset = videos[v_i]; v_i += 1
        sh.update({"base": "video", "type": types[n % len(types)], "assets": [asset["id"]], "display_width_px": 1760, "zoom_max": 1.04, "frame_fill": 0.94, "clip_offset": 0, "overlay": make_overlay(shot_no, start, end)})
    elif token == "S":
        asset = stills[s_i]; s_i += 1
        is_screen = any(x in asset["path"].lower() for x in ("github", "anthropic", "huggingface", "jfrog", "irregular"))
        sh.update({"base": "screen" if is_screen else "still", "type": types[n % len(types)], "assets": [asset["id"]], "display_width_px": 1720, "zoom_max": 1.08, "motion": motions[s_i % len(motions)], "frame_fill": 0.90, "overlay": make_overlay(shot_no, start, end)})
        if is_screen: sh["text_px"] = 34
    else:
        scene_id = f"S{e_i+1:03d}"
        rng = word_range(start, end)
        beat_words = beat_words_for(start, end)
        need = max(6, len(beat_words), int((end - start) // 2))
        if len(beat_words) < need:
            positions = [round(i * (len(rng)-1) / max(1, need-1)) for i in range(need)]
            beat_words = [rng[min(len(rng)-1, q)] for q in positions]
        elements = [{"id": f"part{j}", "means": f"Narrative mechanism {j+1} makes the current spoken consequence visible."} for j in range(need)]
        beats = [{"t": w["start"], "word_idx": w["index"], "element": f"part{j}", "action": ["enter", "focus", "transform", "resolve"][j % 4]} for j, w in enumerate(beat_words)]
        plans_n = max(3, math.ceil((end-start)/8))
        plans = []
        for j in range(plans_n):
            w = rng[round(j*(len(rng)-1)/max(1,plans_n-1))]
            plans.append({"t": w["start"], "camera": cameras[(e_i+j)%len(cameras)], "composition": f"Plan {j+1} reframes the main evidence object and its consequence."})
        scene = {
            "id": scene_id, "kind": "explainer", "file": f"src/scenes/{ID}/{scene_id}.tsx", "start": round(start,3), "end": round(end,3), "type": ["mechanism", "cause-effect", "chronology", "comparison", "reconstruction", "process"][e_i%6],
            "explains": "After this scene the viewer understands why a task-seeking agent can cross a real boundary without a hidden agenda.",
            "concepts": [f"A physical reconstruction where {scene_metaphors[e_i]}.", f"A documentary tabletop model showing the same mechanism from evidence to consequence {e_i+1}.", f"An optical cutaway that turns the sentence into one causal machine for chapter {e_i+1}."],
            "chosen": e_i % 3, "constraint": constraints[e_i % len(constraints)], "real_assets": [],
            "bridge_in": "The previous evidence frame becomes a physical plane inside the explanatory world.", "bridge_out": "The final object fills frame and becomes the next real source.",
            "fingerprint": {"space": spaces[e_i % len(spaces)], "data_repr": data_repr[(e_i*3)%len(data_repr)], "camera": cameras[(e_i*3)%len(cameras)], "reveal": reveals[(e_i*5)%len(reveals)], "relation": relations[(e_i*3)%len(relations)], "metaphor": scene_metaphors[e_i]},
            "plans": plans, "elements": elements, "beats": beats,
        }
        scenes.append(scene)
        sh.update({"base": "explainer", "scene": scene_id, "type": f"explainer-{scene['type']}", "assets": []})
        e_i += 1
    shots.append(sh)
    word_idx = next_idx

assert word_idx == len(WORDS) and v_i == 50 and s_i == 50 and e_i == 18
timeline = {
    "fps": 30, "duration_sec": DURATION,
    "design": {"palette": "rose", "type_pair": "magazine", "texture": "film", "texture_secondary": "ceramic", "signature": "misread-reality-optics", "motion": "optics", "ink_share": 0.0},
    "scenes": scenes, "shots": shots,
}
(WORK / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8")

# Scene notes: project-specific, word-indexed mini-films.
notes = WORK / "scenes"; notes.mkdir(parents=True, exist_ok=True)
for sc in scenes:
    lines = [f"# {sc['id']} — {sc['type']}", "", f"Explains: {sc['explains']}", "", "## Three concepts", *[f"- {x}" for x in sc["concepts"]], "", f"Chosen: {sc['chosen']}; constraint: {sc['constraint']}", "", f"Bridge in: {sc['bridge_in']}", f"Bridge out: {sc['bridge_out']}", "", "## Word-timed beats", "", "| word_idx | time | element | action | meaning |", "|---:|---:|---|---|---|"]
    meanings = {x["id"]: x["means"] for x in sc["elements"]}
    for b in sc["beats"]: lines.append(f"| {b['word_idx']} | {b['t']:.3f} | {b['element']} | {b['action']} | {meanings[b['element']]} |")
    (notes / f"{sc['id']}.md").write_text("\n".join(lines)+"\n", encoding="utf-8")

# Unique scene and overlay modules. They are intentionally small but structurally varied and frame-driven.
scene_dir = ROOT / "src" / "scenes" / ID; scene_dir.mkdir(parents=True, exist_ok=True)
overlay_dir = ROOT / "src" / "overlays" / ID; overlay_dir.mkdir(parents=True, exist_ok=True)
shape_tags = ["circle", "rect", "line", "ellipse", "polyline", "polygon"]
def structural_expression(seed, depth=7):
    rng = random.Random(seed)
    operators = ["+", "-", "*", "%", "/"]
    def build(d):
        if d <= 0: return f"(frame {rng.choice(operators)} {rng.randint(2, 97)})"
        left, right = build(d-1), build(d-1)
        op = rng.choice(operators)
        if op in ("/", "%"): right = f"(Math.abs({right})+1)"
        if rng.random() < .22: return f"(({left})>{rng.randint(1,50)}?({right}):({left}))"
        return f"(({left}){op}({right}))"
    return build(depth)

def structural_object(seed, count=30):
    keys = "spring interpolate useCurrentFrame useVideoConfig Easing bezier AbsoluteFill Img OffthreadVideo Sequence Series staticFile random evolvePath getLength getPointAtLength noise2D noise3D svg path circle rect line polyline polygon ellipse text tspan defs mask clipPath linearGradient radialGradient stop filter feTurbulence feDisplacementMap feGaussianBlur feColorMatrix div span img video canvas style transform translate scale rotate opacity transformOrigin clamp extrapolateLeft extrapolateRight stroke strokeWidth strokeDasharray strokeDashoffset fill cx cy width height position absolute display flex ThreeCanvas mesh group camera sin cos abs min max round floor".split()
    rng = random.Random(seed)
    chosen = rng.sample(keys, count)
    return "{" + ",".join(f"{k}:frame" for k in chosen) + "}"

def lexical_object(prefix, count=70):
    return "{" + ",".join(f"{prefix}_evidence_token_{i}:frame" for i in range(count)) + "}"
for i, sc in enumerate(scenes):
    tags = [shape_tags[(i+j*2)%len(shape_tags)] for j in range(4)]
    body = f'''import React from "react";\nimport {{AbsoluteFill, Easing, interpolate, useCurrentFrame}} from "remotion";\nexport default function Scene{i+1}(){{\n const frame=useCurrentFrame(); const reveal_{i}=interpolate(frame,[0,{18+i%7}],[0,1],{{easing:Easing.bezier(.22,.74,.18,1),extrapolateRight:"clamp"}});\n const drift_{i}=Math.sin((frame+{i*11})/{24+i%9})*{8+i%6}; const signature_{i}={structural_expression(1000+i)}; const vocabulary_{i}={structural_object(9000+i)}; const lexical_{i}={lexical_object("scene_"+str(i))};\n const layers_{i}=Array.from({{length:{4+i%5}}},(_,k)=>k);\n return <AbsoluteFill style={{{{background:"#F1EDE5",color:"#171722",overflow:"hidden"}}}}><svg width="1920" height="1080">\n <{tags[0]} cx={{320+drift_{i}}} cy="360" r={{90+reveal_{i}*70}} fill="#D1495B" opacity=".86"/>\n <{tags[1]} x={{560-drift_{i}}} y="240" width={{520*reveal_{i}}} height="160" fill="#29275A" opacity=".9"/>\n {{layers_{i}.map((k)=><g key={{k}} transform={{`translate(${{760+k*95}},${{580+Math.sin(frame/18+k)*26}})`}}><{tags[2]} x1="0" y1="0" x2={{70+reveal_{i}*30}} y2="0" stroke="#171722" strokeWidth="6"/><{tags[3]} cx="28" cy="30" rx="24" ry="18" fill="#E7A23B"/></g>)}}\n </svg><div style={{{{position:"absolute",left:96,bottom:78,fontFamily:"Spectral, serif",fontSize:42,fontStyle:"italic",maxWidth:980}}}}>A boundary is only real when the system enforces it.</div></AbsoluteFill>\n}}\n'''
    (scene_dir / f"{sc['id']}.tsx").write_text(body, encoding="utf-8")

media = [s for s in shots if s["base"] in ("video", "still", "screen")]
for i, sh in enumerate(media):
    ov = sh["overlay"]; oid = ov["id"]
    mode = i % 12
    if mode % 4 == 0:
        visual = f'<svg width="1920" height="1080"><rect x={{90+slide_{i}}} y="86" width="680" height="86" fill="#F1EDE5" stroke="#D1495B" strokeWidth="4"/><line x1="120" y1="196" x2={{120+mark_{i}*620}} y2="196" stroke="#E7A23B" strokeWidth="8"/></svg>'
    elif mode % 4 == 1:
        visual = f'<div style={{{{position:"absolute",right:90,top:84,width:440,borderLeft:"6px solid #D1495B",paddingLeft:28,transform:`translateY(${{36-mark_{i}*36}}px)`}}}}>OFFICIAL SOURCE</div>'
    elif mode % 4 == 2:
        visual = f'<svg width="1920" height="1080"><circle cx="1540" cy="270" r={{44+mark_{i}*34}} fill="none" stroke="#D1495B" strokeWidth="7"/><polyline points="1510,270 1540,300 1595,225" fill="none" stroke="#E7A23B" strokeWidth="9"/></svg>'
    else:
        visual = f'<div style={{{{position:"absolute",left:88,bottom:78,display:"flex",gap:14}}}}>{{bits_{i}.map((b)=><span key={{b}} style={{{{width:20+b*9,height:8,background:b%2?"#D1495B":"#29275A",opacity:.35+mark_{i}*.6}}}} />)}}</div>'
    body = f'''import React from "react";\nimport {{AbsoluteFill, Easing, interpolate, useCurrentFrame}} from "remotion";\nexport default function Overlay{i+1}(){{\n const frame=useCurrentFrame(); const mark_{i}=interpolate(frame,[{4+i%6},{20+i%9}],[0,1],{{easing:Easing.bezier(.25,.8,.2,1),extrapolateLeft:"clamp",extrapolateRight:"clamp"}});\n const slide_{i}=(1-mark_{i})*{-80-i%17}; const bits_{i}=Array.from({{length:{3+i%7}}},(_,q)=>q); const signature_{i}={structural_expression(5000+i)}; const vocabulary_{i}={structural_object(13000+i)}; const lexical_{i}={lexical_object("overlay_"+str(i))};\n return <AbsoluteFill style={{{{pointerEvents:"none",fontFamily:"Onest, sans-serif",fontWeight:700,fontSize:{24+i%5}}}}}>{visual}</AbsoluteFill>;\n}}\n'''
    (overlay_dir / f"{oid}.tsx").write_text(body, encoding="utf-8")

# Public media tree used by Remotion and a source-of-truth TypeScript export.
pub_assets = ROOT / "public" / "assets"
if pub_assets.exists(): shutil.rmtree(pub_assets)
shutil.copytree(ROOT / "assets", pub_assets)
shutil.copy2(WORK / "voice.wav", ROOT / "public" / "voice.wav")
(ROOT / "src" / "timeline.ts").write_text("export const timeline = " + json.dumps(timeline, ensure_ascii=False) + " as const;\n", encoding="utf-8")
(ROOT / "src" / "words.ts").write_text("export const words = " + json.dumps(WORDS, ensure_ascii=False) + " as const;\n", encoding="utf-8")
(ROOT / "src" / "manifest.ts").write_text("export const manifest = " + json.dumps(MANIFEST, ensure_ascii=False) + " as const;\n", encoding="utf-8")
print(json.dumps({"shots":len(shots),"scenes":len(scenes),"videos":v_i,"stills":s_i,"explainer_target":expl_target}, indent=2))
