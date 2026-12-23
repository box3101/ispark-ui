"""presentation/icons/phosphor-glyphs.ts → ispark_pptx/glyphs.json (단색 기호를 PowerPoint 도형으로 그릴 점 데이터).
기호를 추가했을 때만 다시 돌린다:  pip install fonttools && python export_glyphs.py"""
import json, os, subprocess
from fontTools.pens.recordingPen import RecordingPen
from fontTools.svgLib.path import parse_path
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..', '..')
js = "import('esbuild').then(async({build})=>{const r=await build({entryPoints:['presentation/icons/phosphor-glyphs.ts'],bundle:true,format:'cjs',write:false});const m={exports:{}};new Function('module','exports',r.outputFiles[0].text)(m,m.exports);process.stdout.write(JSON.stringify(m.exports.phosphorGlyphs))})"
src = json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, capture_output=True, check=True).stdout.decode('utf8'))
out = {}
for k, g in src.items():
    vx, vy, vw, _ = map(float, g['viewBox'].split()); f = lambda p: [round((p[0] - vx) * 256 / vw, 1), round((p[1] - vy) * 256 / vw, 1)]
    cmds = []; cur = start = None
    for d in g['paths']:
        pen = RecordingPen(); parse_path(d, pen)
        for op, a in pen.value:
            if op == 'moveTo':
                cmds.append(['M', f(a[0])]); cur = start = a[0]
            elif op == 'lineTo':
                cmds.append(['L', f(a[0])]); cur = a[0]
            elif op == 'curveTo':
                cmds.append(['C'] + [f(p) for p in a]); cur = a[-1]
            elif op == 'qCurveTo':
                q, e = a; c1 = [cur[i] + 2 / 3 * (q[i] - cur[i]) for i in (0, 1)]; c2 = [e[i] + 2 / 3 * (q[i] - e[i]) for i in (0, 1)]
                cmds.append(['C', f(c1), f(c2), f(e)]); cur = e
            elif op == 'closePath' and cur != start:
                cmds.append(['L', f(start)]); cur = start
    out[k] = cmds
json.dump(out, open(os.path.join(HERE, 'ispark_pptx', 'glyphs.json'), 'w', encoding='utf8'), separators=(',', ':'))
print('glyphs', len(out))
