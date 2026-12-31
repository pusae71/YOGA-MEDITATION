"""명상 안내 음성 만들기.

Supertonic 3(모델 OpenRAIL-M)으로 이 컴퓨터에서 직접 만들어요. 돈이나 크레딧이 들지 않아요.
    pip install supertonic soundfile   # ffmpeg도 필요해요
    python tools/voice/make.py         # 없는 문장만 새로 만들고, 안 쓰는 파일은 지우고, voicelist.js를 고쳐 써요
사용 조건에 따라 앱 화면에 ‘AI가 만든 목소리’라고 적어 두어야 해요.
"""
import argparse, json, os, re, subprocess, tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VOICE, SPEED, STEPS, GAP = 'F5', 0.8, 14, 0.9   # 목소리, 빠르기, 다듬는 횟수, 문장 사이 쉼(초)
OUT = ROOT / 'voice' / VOICE.lower()
tts = style = None


def init(model_dir):
    global tts, style
    from supertonic import TTS
    kw = dict(model_dir=model_dir, auto_download=False) if model_dir else {}
    tts = TTS(intra_op_num_threads=1, inter_op_num_threads=1, **kw)
    style = tts.get_voice_style(voice_name=VOICE)


def trim(x, sr):
    import numpy as np
    on = np.flatnonzero(np.abs(x) > 0.006)
    return x[max(0, on[0] - int(.03 * sr)):on[-1] + int(.12 * sr)] if len(on) else x


def make(item):
    import numpy as np, soundfile as sf
    key, _, text = item
    sr, parts = tts.sample_rate, []
    for s in re.split(r'(?<=[.?!])\s+', text):
        wav, _ = tts.synthesize(s, voice_style=style, lang='ko', speed=SPEED, total_steps=STEPS)
        if parts:
            parts.append(np.zeros(int(GAP * sr), dtype=np.float32))
        parts.append(trim(wav.squeeze(), sr))
    x = np.concatenate(parts)
    with tempfile.NamedTemporaryFile(suffix='.wav') as f:
        sf.write(f.name, x, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f.name, '-af', 'highpass=f=70,equalizer=f=220:t=q:w=1:g=2,loudnorm=I=-16:TP=-1.5:LRA=9', '-ac', '1', '-ar', '32000',
                        '-b:a', '48k', '-map_metadata', '-1', str(OUT / f'{key}.mp3')], check=True)
    return key


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--model-dir'); ap.add_argument('--jobs', type=int, default=os.cpu_count()); ap.add_argument('--all', action='store_true')
    a = ap.parse_args()
    items = json.loads(subprocess.check_output(['node', str(ROOT / 'tools/voice/texts.js')]))
    keys = {i[0] for i in items}
    OUT.mkdir(parents=True, exist_ok=True)
    for f in OUT.glob('*.mp3'):
        if f.stem not in keys: f.unlink()
    todo = [i for i in items if a.all or not (OUT / f'{i[0]}.mp3').exists()]
    with ProcessPoolExecutor(a.jobs, initializer=init, initargs=(a.model_dir,)) as ex:
        for n, k in enumerate(ex.map(make, todo), 1):
            if n % 20 == 0 or n == len(todo): print(f'{n}/{len(todo)}', flush=True)
    (ROOT / 'voicelist.js').write_text(
        '/* tools/voice/make.py가 만든 목록이에요. 직접 고치지 마세요. 문장 열쇠(MED.sayKey)마다 voice/ 안의 음성 파일이 하나씩 있어요. */\n'
        f"window.VOICE = {{ dir: 'voice/{VOICE.lower()}/', keys: {json.dumps(sorted(keys))} }};\n", encoding='utf-8')
    print('끝', len(keys), '문장')
