"""Aula-piloto v3 — paleta da área de membros (azul/roxo), fundos em gradiente suave, Advercase nos títulos,
coluna da direita livre para o rosto (câmera), vídeos sem moldura, animações por toque e transição push."""
import os, subprocess
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from lxml import etree

AQ = os.path.dirname(os.path.abspath(__file__))
TIT, CORPO = 'Advercase Bold', 'Avenir Next'
SUP, BORDA, AZUL, ROXO, CLARO, VERDE, VERM, BRANCO, CINZA = '1E2028', '3A3F5C', '4F6EF7', '8B5CF6', 'A5B4FC', '10B981', 'EF4444', 'F1F3FB', '8892A4'
P = None
def nova():
    global P
    P = Presentation(); P.slide_width, P.slide_height = Inches(13.333), Inches(7.5); return P
MID = '/home/user/art/englishbygediel/livro/midia'
X0, LARG = 0.7, 8.2          # área de conteúdo; da direita de 9.3in em diante fica livre p/ o rosto
NS = 'http://schemas.openxmlformats.org/presentationml/2006/main'
A = 'http://schemas.openxmlformats.org/drawingml/2006/main'
cor = lambda h: RGBColor.from_string(h)

def novo(bg='bg-glow'):
    s = P.slides.add_slide(P.slide_layouts[6])
    s.shapes.add_picture(os.path.join(AQ, 'img', bg + '.jpg'), 0, 0, P.slide_width, P.slide_height)
    s._anim = []; return s

def runs(p, texto, tam, c, fonte=CORPO, neg=False):
    for j, parte in enumerate(texto.split('**')):  # **destaque** em azul-claro
        if not parte: continue
        r = p.add_run(); r.text = parte; f = r.font; f.size = Pt(tam); f.name = fonte
        f.bold = (neg or j % 2 == 1) and fonte == CORPO; f.color.rgb = cor(CLARO if j % 2 == 1 else c)

def txt(s, x, y, w, h, texto, tam=32, c=BRANCO, neg=False, al=PP_ALIGN.LEFT, anim=False, meio=False, fonte=CORPO):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h)); tf = tb.text_frame; tf.word_wrap = True
    if meio: tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    for i, linha in enumerate(texto.split('\n')):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph(); p.alignment = al; runs(p, linha, tam, c, fonte, neg)
    if anim: s._anim.append(tb)
    return tb

def vidro(shape, hexcor, alfa, borda=None):
    """preenchimento translúcido (efeito vidro) + borda fina"""
    shape.fill.solid(); shape.fill.fore_color.rgb = cor(hexcor)
    clr = shape.fill._xPr.find('.//{%s}srgbClr' % A); clr.append(etree.fromstring('<a:alpha xmlns:a="%s" val="%d"/>' % (A, alfa * 1000)))
    if borda: shape.line.color.rgb = cor(borda); shape.line.width = Pt(1.25)
    else: shape.line.fill.background()
    shape.shadow.inherit = False

def cartao(s, x, y, w, h, texto, tam=30, fundo=SUP, alfa=70, borda=BORDA, c=BRANCO, anim=True, al=PP_ALIGN.CENTER):
    b = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    b.adjustments[0] = 0.18; vidro(b, fundo, alfa, borda)
    tf = b.text_frame; tf.word_wrap = True; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    for i, linha in enumerate(texto.split('\n')):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph(); p.alignment = al; runs(p, linha, tam, c, neg=True)
    if anim: s._anim.append(b)
    return b

def titulo(s, t, sub=None, icone=None):
    txt(s, X0, 0.45, LARG, 1.0, t, 46 if len(t) <= 24 else 38, BRANCO, fonte=TIT)
    b = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(X0), Inches(1.42), Inches(1.2), Inches(0.08)); vidro(b, AZUL, 100)
    if sub: txt(s, X0, 1.6, LARG, 0.6, sub, 20, CINZA)
    if icone: img(s, icone, X0 + LARG - 0.9, 0.45, 0.9, False)

def img(s, cod, x, y, w, anim=True):
    import re as _re
    ch = ''.join(chr(int(c, 16)) for c in cod.split('-')) if _re.fullmatch(r'[0-9A-F-]+', cod) else cod
    if cod in ('26A0', '270D'): ch += '\ufe0f'
    pic = s.shapes.add_textbox(Inches(x - 0.2), Inches(y - 0.1), Inches(w + 0.4), Inches(w + 0.2)); tf = pic.text_frame
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE; p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = ch; r.font.size = Pt(int(w * 58)); r.font.name = 'Apple Color Emoji'
    if anim: s._anim.append(pic)
    return pic

def video(s, nome, x, y, w, legenda=None, hmax=4.4):
    d = AQ if os.path.exists(os.path.join(AQ, nome + '.mp4')) else MID
    mp4, jpg = os.path.join(d, nome + '.mp4'), os.path.join(d, nome + '.jpg')
    if not os.path.exists(jpg):
        jpg = os.path.join('/tmp', nome + '-poster.jpg'); subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mp4, '-frames:v', '1', jpg])
    vw, vh = map(int, subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', mp4]).decode().split(','))
    h = w * vh / vw
    if h > hmax: h = hmax; w = h * vw / vh
    s.shapes.add_movie(mp4, Inches(x), Inches(y), Inches(w), Inches(h), poster_frame_image=jpg, mime_type='video/mp4')
    if legenda: txt(s, x, y + h + 0.12, w, 0.7, legenda, 24, BRANCO, al=PP_ALIGN.CENTER)
    s._video = True
    return w, h

def link(s, x, y, w, texto, url, tam=24):
    b = cartao(s, x, y, w, 0.7, '', tam, al=PP_ALIGN.LEFT)
    p = b.text_frame.paragraphs[0]; r = p.add_run(); r.text = '▶  ' + texto; r.font.size = Pt(tam); r.font.name = CORPO; r.font.bold = True
    r.font.color.rgb = cor(CLARO); r.hyperlink.address = url

def finalizar(s):
    el = s._element; csld = el.find('{%s}cSld' % NS)
    tr = etree.fromstring('<p:transition xmlns:p="%s" spd="med"><p:push dir="l"/></p:transition>' % NS)
    clr = el.find('{%s}clrMapOvr' % NS); (clr if clr is not None else csld).addnext(tr)
    if getattr(s, '_video', False) or not s._anim: return
    i = [2]
    def nid(): i[0] += 1; return i[0]
    cl = ''
    for sh in s._anim:
        sp = sh.shape_id
        cl += ('<p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst>'
               '<p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
               '<p:par><p:cTn id="%d" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" nodeType="clickEffect">'
               '<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
               '<p:set><p:cBhvr><p:cTn id="%d" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
               '<p:tgtEl><p:spTgt spid="%d"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
               '<p:to><p:strVal val="visible"/></p:to></p:set>'
               '<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="%d" dur="500"/><p:tgtEl><p:spTgt spid="%d"/></p:tgtEl></p:cBhvr></p:animEffect>'
               '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
               % (nid(), nid(), nid(), nid(), sp, nid(), sp))
    tm = ('<p:timing xmlns:p="%s"><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
          '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>%s</p:childTnLst></p:cTn>'
          '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
          '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
          '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>') % (NS, cl)
    tr.addnext(etree.fromstring(tm))

