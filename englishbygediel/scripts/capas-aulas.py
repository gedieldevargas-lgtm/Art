"""Capas das aulas na área nova. Lê a pasta das capas prontas e gera nova/img/aulas/ (grande e pequena) + nova/capas-aulas.js.
Trocou alguma foto? Rode de novo: python3 scripts/capas-aulas.py <pasta com capas-aulas.json> e depois node scripts/nova-area.mjs"""
import json, os, re, sys, unicodedata
from PIL import Image
src = sys.argv[1]; raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); out = os.path.join(raiz, 'nova/img/aulas')
os.makedirs(out, exist_ok=True)
n = lambda s: re.sub(r'[^a-z0-9]+', '', unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower())
mapa = json.load(open(os.path.join(src, 'capas-aulas.json'))); m = {}
for k, v in mapa.items():
    # grande (em cima do vídeo) e pequena (lista), as duas com título; "-l" é a foto sem título, pro card do Início
    for suf, w, q, arq in (('', 1280, 80, v['capa']), ('-p', 640, 78, v['capa']), ('-l', 900, 76, v['limpa'])):
        im = Image.open(os.path.join(src, arq)).convert('RGB')
        im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(os.path.join(out, k + suf + '.webp'), quality=q, method=6)
    m[n(v['titulo'])] = k
for k, v in mapa.items(): m.setdefault(n(v['titulo_na_capa']), k)
js = '/* GERADO por scripts/capas-aulas.py: título da aula (só letras e números) -> arquivo da capa em nova/img/aulas/ */\nwindow.NVA=' + json.dumps(m, separators=(',', ':'), sort_keys=True) + ';\n'
open(os.path.join(raiz, 'nova/capas-aulas.js'), 'w').write(js); print(len(mapa), 'capas,', len(m), 'chaves')
