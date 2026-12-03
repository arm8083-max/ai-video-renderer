#!/usr/bin/env python3
"""
validate.py: жёсткие проверки раскадровки. Рендерить можно только при коде возврата 0.

Запуск:
  python tools/validate.py --timeline work/V01/timeline.json --manifest assets/manifest.json \
      --words work/V01/words.json --root . [--prev-scenes src/scenes/V00 src/scenes/V99]

Формат timeline.json описан в docs/04_build_render.md.
Все пороги в словаре CFG ниже. Менять их без разрешения автора нельзя.
"""
import argparse
import collections
import json
import math
import os
import re
import sys

CFG = dict(
    VIDEO_MIN=5.0, VIDEO_MAX=8.0,
    STILL_MIN=3.0, STILL_MAX=7.0,
    SCREEN_MIN=3.0, SCREEN_MAX=8.0,
    MEME_MIN=1.0, MEME_MAX=4.0,
    EXPL_MIN=8.0, EXPL_MAX=30.0,
    VIDEO_SHARE_MIN=0.30,
    STILL_SHARE_MIN=0.10, STILL_SHARE_MAX=0.30,
    EXPL_SHARE_MIN=0.30, EXPL_SHARE_MAX=0.40,
    MEME_SHARE_MAX=0.04, GEN_SHARE_MAX=0.05,
    REAL_ON_SCREEN_MIN=0.60,
    MAX_VIDEO_GAP=60.0, HOOK_SEC=40.0, HOOK_VIDEOS_MIN=4,
    MAX_STILLS_IN_ROW=3, MAX_EXPL_SCENES_IN_ROW=2,
    CALLBACK_GAP=180.0, PHASH_NEAR=6,
    HARD_CUT_MIN=0.40, HARD_CUT_MAX=0.60,
    DESIGNED_MAX_SHARE=0.25,
    MOTION_MAX_SHARE=0.15, MOTION_TYPES_MAX_REQUIRED=10,
    TRANSITION_TYPES_MIN=8, TRANSITION_TYPES_MIN_LONG=10, LONG_SEC=1500,
    SHOT_TYPES_MIN=12, SHOT_TYPES_MIN_SHORT=8,
    BEATS_MIN=4, BEAT_MAX_GAP=3.0,
    FINGERPRINT_SAME_NEIGHBOR=3, FINGERPRINT_SAME_ANY=4,
    SCENE_CODE_JACCARD_MAX=0.60,
    SYNC_EARLY=0.30, SYNC_LATE=0.15,
    SHARP_MIN_IMG=30.0, SHARP_MIN_VID=20.0, BPP_MIN=0.7,
    VIDEO_MBPS_MIN=3.5, VIDEO_MIN_HEIGHT=1080, VIDEO_ZOOM_TOL=0.92,
)

BASES = {"video", "still", "screen", "explainer", "meme", "generated"}
WHY = {"reveal", "contrast", "cause_effect", "zoom_context", "proof",
       "match", "beat", "emphasis", "topic_shift", "callback"}
FP_FIELDS = ("layout", "entry", "camera", "main_motion", "metaphor")
PALETTES = {"vermilion", "ultramarine", "saffron", "rose", "viridian"}
TYPE_PAIRS = {"magazine", "instrument", "poster"}
TEXTURES = {"paper", "riso", "film", "metal", "ceramic"}

V = []


def bad(msg):
    V.append(msg)


def popcount(x):
    return bin(x).count("1")


def runs_too_long(seq, max_run):
    out = []
    run = 1
    for i in range(1, len(seq)):
        run = run + 1 if seq[i] == seq[i - 1] else 1
        if run > max_run:
            out.append(i)
    return out


def abab(seq):
    return [i for i in range(len(seq) - 3)
            if seq[i] == seq[i + 2] and seq[i + 1] == seq[i + 3] and seq[i] != seq[i + 1]]


def code_tokens(text):
    text = re.sub(r"/\*.*?\*/", " ", text, flags=re.S)
    text = re.sub(r"//[^\n]*", " ", text)
    text = re.sub(r"`[^`]*`|\"[^\"\n]*\"|'[^'\n]*'", " S ", text)
    text = re.sub(r"\b\d+(\.\d+)?\b", " N ", text)
    return re.findall(r"[A-Za-z_]\w*|[^\s\w]", text)


def shingles(tokens, n=4):
    return {tuple(tokens[i:i + n]) for i in range(max(0, len(tokens) - n + 1))}


def jaccard(a, b):
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--timeline", required=True)
    ap.add_argument("--manifest", required=True)
    ap.add_argument("--words", default=None)
    ap.add_argument("--root", default=".")
    ap.add_argument("--prev-scenes", nargs="*", default=[])
    ap.add_argument("--prev-timelines", nargs="*", default=[])
    ap.add_argument("--report", default=None)
    args = ap.parse_args()

    tl = json.load(open(args.timeline, encoding="utf-8"))
    man = {m["id"]: m for m in json.load(open(args.manifest, encoding="utf-8"))}
    shots = sorted(tl["shots"], key=lambda s: s["start"])
    scenes = {s["id"]: s for s in tl.get("scenes", [])}
    total = float(tl["duration_sec"])
    C = CFG

    # ---------- 0. дизайн-набор ----------
    des = tl.get("design", {})
    if des.get("palette") not in PALETTES:
        bad(f"design.palette должна быть одной из {sorted(PALETTES)}")
    if des.get("type_pair") not in TYPE_PAIRS:
        bad(f"design.type_pair должна быть одной из {sorted(TYPE_PAIRS)}")
    if des.get("texture") not in TEXTURES:
        bad(f"design.texture должна быть одной из {sorted(TEXTURES)}")
    if not des.get("signature"):
        bad("design.signature: укажи фирменный приём ролика")
    for pt in args.prev_timelines:
        if os.path.exists(pt):
            pd = json.load(open(pt, encoding="utf-8")).get("design", {})
            if all(pd.get(k) == des.get(k) for k in ("palette", "type_pair", "texture")):
                bad(f"дизайн-набор (палитра, шрифты, материал) совпадает с роликом {pt}, выбери другой")

    # ---------- 1. непрерывность раскадровки ----------
    prev_end = 0.0
    for s in shots:
        if s.get("base") not in BASES:
            bad(f"{s['id']}: base должен быть один из {sorted(BASES)}")
        if abs(s["start"] - prev_end) > 0.05:
            bad(f"{s['id']}: щель или наложение, начало {s['start']:.2f}, ожидалось {prev_end:.2f}")
        prev_end = s["end"]
    if abs(prev_end - total) > 0.1:
        bad(f"раскадровка кончается на {prev_end:.2f}, а ролик длится {total:.2f}")

    # ---------- 2. длины шотов ----------
    limits = {"video": (C["VIDEO_MIN"], C["VIDEO_MAX"]), "still": (C["STILL_MIN"], C["STILL_MAX"]),
              "screen": (C["SCREEN_MIN"], C["SCREEN_MAX"]), "meme": (C["MEME_MIN"], C["MEME_MAX"])}
    for s in shots:
        d = s["end"] - s["start"]
        if s.get("base") in limits:
            lo, hi = limits[s["base"]]
            if not (lo - 0.05 <= d <= hi + 0.05):
                bad(f"{s['id']}: {s['base']} длится {d:.2f} с, допустимо {lo}–{hi}")

    # ---------- 3. баланс по экранному времени ----------
    t_by = collections.Counter()
    for s in shots:
        t_by[s.get("base")] += s["end"] - s["start"]
    share = {k: v / total for k, v in t_by.items()}
    real_time = t_by["video"] + t_by["still"] + t_by["screen"]
    for s in shots:
        if s.get("base") == "explainer" and scenes.get(s.get("scene"), {}).get("real_assets"):
            real_time += s["end"] - s["start"]
    if share.get("video", 0) < C["VIDEO_SHARE_MIN"]:
        bad(f"видео {share.get('video', 0):.0%} экранного времени, нужно не менее {C['VIDEO_SHARE_MIN']:.0%}")
    stills = share.get("still", 0) + share.get("screen", 0)
    if not (C["STILL_SHARE_MIN"] <= stills <= C["STILL_SHARE_MAX"]):
        bad(f"фото и скриншоты {stills:.0%}, нужно {C['STILL_SHARE_MIN']:.0%}–{C['STILL_SHARE_MAX']:.0%} (иначе слайд-шоу)")
    ex = share.get("explainer", 0)
    if not (C["EXPL_SHARE_MIN"] <= ex <= C["EXPL_SHARE_MAX"]):
        bad(f"объясняющие Remotion-сцены {ex:.0%}, нужно {C['EXPL_SHARE_MIN']:.0%}–{C['EXPL_SHARE_MAX']:.0%}")
    if share.get("meme", 0) > C["MEME_SHARE_MAX"]:
        bad(f"мемов {share['meme']:.0%}, не более {C['MEME_SHARE_MAX']:.0%}")
    if share.get("generated", 0) > C["GEN_SHARE_MAX"]:
        bad(f"генерации {share['generated']:.0%}, не более {C['GEN_SHARE_MAX']:.0%}")
    if real_time / total < C["REAL_ON_SCREEN_MIN"]:
        bad(f"реальных материалов на экране {real_time / total:.0%}, нужно не менее {C['REAL_ON_SCREEN_MIN']:.0%}")

    # ---------- 4. видео равномерно ----------
    vids = [s for s in shots if s.get("base") == "video"]
    marks = [0.0] + [s["start"] for s in vids] + [total]
    marks.sort()
    gaps = [(b - a, a) for a, b in zip(marks, marks[1:])]
    worst = max(gaps)
    if worst[0] > C["MAX_VIDEO_GAP"] + 8.0:
        bad(f"промежуток без видео {worst[0]:.0f} с начиная с {worst[1]:.0f} с, допустимо {C['MAX_VIDEO_GAP']:.0f}")
    if sum(1 for s in vids if s["start"] < C["HOOK_SEC"]) < C["HOOK_VIDEOS_MIN"]:
        bad(f"в первые {C['HOOK_SEC']:.0f} с меньше {C['HOOK_VIDEOS_MIN']} видеофрагментов")

    # ---------- 5. слайд-шоу и цепочки одинакового ----------
    still_like = [1 if s.get("base") in ("still", "screen") else 0 for s in shots]
    run = 0
    for i, v in enumerate(still_like):
        run = run + 1 if v else 0
        if run > C["MAX_STILLS_IN_ROW"]:
            bad(f"{shots[i]['id']}: больше {C['MAX_STILLS_IN_ROW']} фото подряд, вставь видео или объясняющую сцену")
            break
    expl_run, scene_seq = 0, []
    for s in shots:
        if s.get("base") == "explainer":
            if not scene_seq or scene_seq[-1] != s.get("scene"):
                scene_seq.append(s.get("scene"))
                expl_run += 1
            if expl_run > C["MAX_EXPL_SCENES_IN_ROW"]:
                bad(f"{s['id']}: больше {C['MAX_EXPL_SCENES_IN_ROW']} объясняющих сцен подряд")
                break
        else:
            scene_seq, expl_run = [], 0

    # ---------- 6. ассеты: реестр, повторы, качество ----------
    uses = collections.defaultdict(list)
    for s in shots:
        for aid in s.get("assets", []):
            uses[aid].append(s)
    for aid, ss in uses.items():
        if aid not in man:
            bad(f"{ss[0]['id']}: ассет {aid} нет в реестре")
            continue
        if len(ss) > 1:
            ss = sorted(ss, key=lambda x: x["start"])
            ok = len(ss) == 2 and ss[1].get("callback") and ss[1]["start"] - ss[0]["end"] >= C["CALLBACK_GAP"]
            if not ok:
                bad(f"ассет {aid} показан {len(ss)} раза ({', '.join(x['id'] for x in ss)}). Повтор запрещён; "
                    f"исключение: один осознанный возврат (callback=true) не раньше чем через {C['CALLBACK_GAP']:.0f} с")
    used_ids = [a for a in uses if a in man]
    for i in range(len(used_ids)):
        for j in range(i + 1, len(used_ids)):
            h1, h2 = man[used_ids[i]].get("phash"), man[used_ids[j]].get("phash")
            if h1 and h2 and popcount(int(h1, 16) ^ int(h2, 16)) <= C["PHASH_NEAR"]:
                bad(f"ассеты {used_ids[i]} и {used_ids[j]} почти одинаковые кадры (дубль)")
    for s in shots:
        for aid in s.get("assets", []):
            a = man.get(aid)
            if not a:
                continue
            if not a.get("visual_ok") or not a.get("watermark_free"):
                bad(f"{aid}: не отмечен осмотр глазами (visual_ok и watermark_free)")
            if not a.get("source_url") or not a.get("license_class"):
                bad(f"{aid}: нет source_url или license_class")
            need, zoom = s.get("display_width_px"), s.get("zoom_max")
            if s.get("base") not in ("explainer",) and (need is None or zoom is None):
                bad(f"{s['id']}: укажи display_width_px и zoom_max, чтобы проверить разрешение")
            elif need is not None and zoom is not None:
                k = C["VIDEO_ZOOM_TOL"] if a["kind"] == "video" else 1.0
                if s.get("base") == "meme":
                    k = 0.5  # мем показывается небольшим кадром, ему хватает меньше пикселей
                if a["width"] < need * zoom * k:
                    bad(f"{s['id']}: ассет {aid} {a['width']} px показан шириной {need} px с зумом до {zoom}. "
                        f"Не хватает пикселей (нужно {math.ceil(need * zoom * k)}). Уменьши размер или замени ассет")
            if a["kind"] == "image":
                if a.get("sharpness", 0) < C["SHARP_MIN_IMG"]:
                    bad(f"{aid}: мыльное изображение (резкость {a.get('sharpness')})")
                ext = os.path.splitext(a["path"])[1].lower()
                if ext in (".jpg", ".jpeg", ".webp") and a.get("bpp", 9) < C["BPP_MIN"]:
                    bad(f"{aid}: изображение сильно пережато ({a.get('bpp')} бит/пиксель)")
            else:
                meme = s.get("base") == "meme"
                min_h = 720 if meme else C["VIDEO_MIN_HEIGHT"]
                min_mbps = 2.0 if meme else C["VIDEO_MBPS_MIN"]
                if a["height"] < min_h:
                    bad(f"{aid}: видео {a['height']}p, нужно от {min_h}p")
                if a.get("bitrate_mbps", 99) < min_mbps:
                    bad(f"{aid}: низкий битрейт видео {a.get('bitrate_mbps')} Мбит/с")
                if a.get("sharpness", 99) < C["SHARP_MIN_VID"]:
                    bad(f"{aid}: мыльное видео (резкость {a.get('sharpness')})")
                if s.get("base") == "video":
                    d = s["end"] - s["start"]
                    if abs(a["duration"] - d) > 0.2 and a["duration"] < d - 0.05:
                        bad(f"{s['id']}: фрагмент {aid} длится {a['duration']:.1f} с, шот {d:.1f} с (не крутить по кругу)")

    # ---------- 7. зачем каждая склейка ----------
    for s in shots[1:]:
        if s.get("why") not in WHY:
            bad(f"{s['id']}: поле why должно быть одним из {sorted(WHY)}")
        if len(str(s.get("bridge", "")).strip()) < 8:
            bad(f"{s['id']}: опиши в bridge, что связывает этот кадр с предыдущим (объект, цвет, направление, слово)")

    # ---------- 8. разнообразие движения, переходов, типов ----------
    motion_shots = [s for s in shots if s.get("base") in ("still", "screen")]
    motions = [s.get("motion", "?") for s in motion_shots]
    if motions:
        need_types = min(C["MOTION_TYPES_MAX_REQUIRED"], max(3, len(motions) // 6))
        if len(set(motions)) < need_types:
            bad(f"видов движения картинок {len(set(motions))}, нужно не менее {need_types}")
        top, cnt = collections.Counter(motions).most_common(1)[0]
        if len(motions) >= 20 and cnt / len(motions) > C["MOTION_MAX_SHARE"]:
            bad(f"движение «{top}» занимает {cnt / len(motions):.0%} фото-шотов, допустимо {C['MOTION_MAX_SHARE']:.0%}")
        for i in runs_too_long(motions, 1):
            bad(f"{motion_shots[i]['id']}: то же движение «{motions[i]}» два раза подряд")
            break
        if abab(motions):
            bad("чередование движений A-B-A-B")
    trans = [s.get("transition_in", "cut") for s in shots[1:]]
    if trans:
        cuts = sum(1 for t in trans if t == "cut") / len(trans)
        if not (C["HARD_CUT_MIN"] <= cuts <= C["HARD_CUT_MAX"]):
            bad(f"жёстких склеек {cuts:.0%}, нужно {C['HARD_CUT_MIN']:.0%}–{C['HARD_CUT_MAX']:.0%}")
        designed = [t for t in trans if t != "cut"]
        need_tr = C["TRANSITION_TYPES_MIN_LONG"] if total >= C["LONG_SEC"] else C["TRANSITION_TYPES_MIN"]
        if len(set(designed)) < need_tr:
            bad(f"видов переходов {len(set(designed))}, нужно не менее {need_tr}")
        if designed:
            top, cnt = collections.Counter(designed).most_common(1)[0]
            if cnt / len(designed) > C["DESIGNED_MAX_SHARE"]:
                bad(f"переход «{top}» занимает {cnt / len(designed):.0%} переходов, допустимо {C['DESIGNED_MAX_SHARE']:.0%}")
            if runs_too_long(designed, 1):
                bad("один и тот же спроектированный переход идёт два раза подряд")
            if abab(designed):
                bad("чередование переходов A-B-A-B")
    types = [s.get("type", "?") for s in shots]
    need_ty = C["SHOT_TYPES_MIN"] if total >= 900 else C["SHOT_TYPES_MIN_SHORT"]
    if len(set(types)) < need_ty:
        bad(f"типов шотов {len(set(types))}, нужно не менее {need_ty}")
    for i in runs_too_long(types, 2):
        bad(f"{shots[i]['id']}: тип шота «{types[i]}» три раза подряд")
        break
    if abab(types):
        bad("чередование типов шотов A-B-A-B")

    # ---------- 9. объясняющие сцены ----------
    expl = [sc for sc in tl.get("scenes", []) if sc.get("kind") == "explainer"]
    fps_seen = {}
    for sc in expl:
        d = sc["end"] - sc["start"]
        if not (C["EXPL_MIN"] - 0.05 <= d <= C["EXPL_MAX"] + 0.05):
            bad(f"сцена {sc['id']} длится {d:.1f} с, допустимо {C['EXPL_MIN']}–{C['EXPL_MAX']}")
        if len(str(sc.get("explains", "")).strip()) < 15:
            bad(f"сцена {sc['id']}: заполни explains («после сцены зритель поймёт…»)")
        beats = sc.get("beats", [])
        if len(beats) < max(C["BEATS_MIN"], int(d // 3)):
            bad(f"сцена {sc['id']}: {len(beats)} битов, нужно не менее {max(C['BEATS_MIN'], int(d // 3))} "
                f"(одна фраза, одно изменение на экране)")
        ts = sorted(b["t"] for b in beats) if beats else []
        for b in beats:
            if not isinstance(b.get("word_idx"), int) or not b.get("element") or not b.get("action"):
                bad(f"сцена {sc['id']}: у каждого бита нужны word_idx, element, action")
                break
        if ts:
            if ts[0] - sc["start"] > 1.0:
                bad(f"сцена {sc['id']}: первый бит позже чем через 1 с после начала")
            if sc["end"] - ts[-1] > 2.5:
                bad(f"сцена {sc['id']}: последний бит за {sc['end'] - ts[-1]:.1f} с до конца, сцена «висит»")
            for a, b in zip(ts, ts[1:]):
                if b - a > C["BEAT_MAX_GAP"]:
                    bad(f"сцена {sc['id']}: пауза {b - a:.1f} с без изменений на экране (допустимо {C['BEAT_MAX_GAP']})")
                    break
        fp = sc.get("fingerprint", {})
        if any(not fp.get(f) for f in FP_FIELDS):
            bad(f"сцена {sc['id']}: заполни fingerprint {FP_FIELDS}")
    order = sorted(expl, key=lambda x: x["start"])
    for i, a in enumerate(order):
        for j in range(i + 1, len(order)):
            b = order[j]
            same = sum(1 for f in FP_FIELDS if a.get("fingerprint", {}).get(f) == b.get("fingerprint", {}).get(f))
            if a["fingerprint"].get("metaphor") == b["fingerprint"].get("metaphor"):
                bad(f"сцены {a['id']} и {b['id']} построены на одной метафоре")
            limit = C["FINGERPRINT_SAME_NEIGHBOR"] if j == i + 1 else C["FINGERPRINT_SAME_ANY"]
            if same >= limit:
                bad(f"сцены {a['id']} и {b['id']} совпадают по {same} из 5 полей fingerprint (шаблон)")

    # ---------- 10. схожесть кода сцен ----------
    sh = {}
    for sc in expl:
        p = os.path.join(args.root, sc.get("file", ""))
        if not sc.get("file") or not os.path.exists(p):
            bad(f"сцена {sc['id']}: файл сцены не найден ({sc.get('file')})")
            continue
        sh[sc["id"]] = shingles(code_tokens(open(p, encoding="utf-8").read()))
    ids = list(sh)
    for i in range(len(ids)):
        for j in range(i + 1, len(ids)):
            jac = jaccard(sh[ids[i]], sh[ids[j]])
            if jac > C["SCENE_CODE_JACCARD_MAX"]:
                bad(f"код сцен {ids[i]} и {ids[j]} похож на {jac:.0%}: это один шаблон с разными данными, перережиссируй")
    for d in args.prev_scenes:
        for fn in os.listdir(d) if os.path.isdir(d) else []:
            if fn.endswith((".tsx", ".ts", ".jsx", ".js")):
                other = shingles(code_tokens(open(os.path.join(d, fn), encoding="utf-8").read()))
                for sid, s1 in sh.items():
                    jac = jaccard(s1, other)
                    if jac > C["SCENE_CODE_JACCARD_MAX"]:
                        bad(f"код сцены {sid} похож на {fn} из прошлого ролика на {jac:.0%}")

    # ---------- 11. синхрон с озвучкой ----------
    if args.words:
        w = json.load(open(args.words, encoding="utf-8"))
        w = w.get("words", w) if isinstance(w, dict) else w
        for s in shots:
            idx = s.get("anchor_word_idx")
            if idx is None:
                bad(f"{s['id']}: нет anchor_word_idx")
                continue
            if not (0 <= idx < len(w)):
                bad(f"{s['id']}: anchor_word_idx {idx} вне words.json")
                continue
            delta = s["start"] - w[idx]["start"]
            if not (-C["SYNC_EARLY"] <= delta <= C["SYNC_LATE"]):
                bad(f"{s['id']}: рассинхрон {delta:+.2f} с относительно слова «{w[idx].get('word', '')}» "
                    f"(допустимо от -{C['SYNC_EARLY']} до +{C['SYNC_LATE']})")

    # ---------- итог ----------
    summary = {k: round(v, 3) for k, v in share.items()}
    print("доли экранного времени:", summary, f"| реальное на экране {real_time / total:.0%}")
    print(f"шотов {len(shots)}, объясняющих сцен {len(expl)}, ассетов использовано {len(used_ids)}")
    if args.report:
        json.dump({"violations": V, "shares": summary}, open(args.report, "w", encoding="utf-8"),
                  ensure_ascii=False, indent=1)
    if V:
        groups = collections.OrderedDict()
        for v in V:
            key = re.sub(r"[A-Z]\d{3,4}|\d+(\.\d+)?", "#", v)[:45]
            groups.setdefault(key, []).append(v)
        print(f"\nНАРУШЕНИЙ: {len(V)} ({len(groups)} видов). Рендерить нельзя, исправь решение (а не пороги):")
        for vs in groups.values():
            for v in vs[:3]:
                print(" -", v)
            if len(vs) > 3:
                print(f"   ... и ещё {len(vs) - 3} таких же")
        sys.exit(1)
    print("OK: все проверки пройдены")


if __name__ == "__main__":
    main()
