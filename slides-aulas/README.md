# Slides das aulas (Keynote)

Gerador dos slides das aulas do Tracker, em ordem (M2A1, M2A2, M3A1...).

- `slides_lib.py` — visual (cores da área de membros, fundos em `img/`, Advercase nos títulos, lado direito livre para a câmera, animação a cada toque, transição push).
- `tracker.py` — conteúdo de cada aula. Gerar: `python3 tracker.py` (todas) ou `python3 tracker.py M4A1 M4A2`.
- `pptx/` — os arquivos prontos para abrir no Keynote.

Precisa de `python-pptx`, `ffmpeg` (vídeos) e da fonte Advercase instalada no Mac para os títulos.
