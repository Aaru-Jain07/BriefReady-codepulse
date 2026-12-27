"""Draws docs/banner.svg. Needs: pip install fonttools brotli"""
import base64, io, glob, pathlib
from fontTools import subset
from fontTools.ttLib import TTFont
R=pathlib.Path(__file__).resolve().parent.parent
def font(pat,text):
    f=TTFont(sorted(glob.glob(str(R/'public/fonts'/pat)))[0]); o=subset.Options(); o.flavor='woff2'; s=subset.Subsetter(o); s.populate(text=text); s.subset(f); f.flavor='woff2'; b=io.BytesIO(); f.save(b); return base64.b64encode(b.getvalue()).decode()
T='BriefReady Your client said “simple website.” Now what? Every line of the brief points back to the client’s own words. Bhai ek simple website chahiye, Diwali se pehle, budget 40k ke aas paas. What to build Website Pages 3 or 15? Ask Deadline Which week? Budget Limit or idea? Clear Client message Brief 0123456789'
H,B=font('*ricolage*',T),font('figtree.woff2',T)
rows=[('What to build','Website','Clear',1),('Pages','3 or 15?','Ask',0),('Deadline','Which week?','Ask',0),('Budget','Limit or idea?','Ask',0)]
from fontTools.varLib.instancer import instantiateVariableFont
F=instantiateVariableFont(TTFont(str(R/'public/fonts/figtree.woff2')),{'wght':520}); CM,HM,UP=F.getBestCmap(),F['hmtx'],F['head'].unitsPerEm
wide=lambda t:sum(HM[CM[ord(c)]][0] for c in t)/UP*22
# words in each line: (text, row it leads to)
lines=[[('Bhai ek ',None),('simple',1),(' ',None),('website',0)],[('chahiye, ',None),('Diwali se pehle',2)],[('budget ',None),('40k',3),(' ke aas paas.',None)]]
marks=[];msg=[];src={}
for li,l in enumerate(lines):
    x,y=576,140+li*44
    for t,k in l:
        w=wide(t)
        if k is not None: marks.append(f'<rect class="m" style="animation-delay:{.3+k*.55}s" x="{x-3:.0f}" y="{y-20}" width="{w+6:.0f}" height="27" rx="4" fill="{"#A9E0B5" if k==0 else "#FFD24A"}"/>'); src[k]=(x,x+w,y+10)
        msg.append(f'<text x="{x:.1f}" y="{y}" xml:space="preserve">{t}</text>'); x+=w
r=[]
for i,(a,b,c,ok) in enumerate(rows):
    y=96+i*62; d=.7+i*.55; x0,x1,sy=src[i]; sy+=(4 if i==1 else 0)
    r.append(f'<path class="t" pathLength="1" style="animation-delay:{d}s" d="M{x0:.0f} {sy}L826 {sy}C862 {sy} 850 {y+26} 886 {y+26}" fill="none" stroke="#C65BBE" stroke-width="2.5"/><g class="r" style="animation-delay:{d+.45}s"><rect x="886" y="{y}" width="262" height="52" rx="9" fill="#fff"/><text class="b" x="902" y="{y+21}" font-size="14" fill="#6C5570">{a}</text><text class="h" x="902" y="{y+42}" font-size="19" fill="#2B1030">{b}</text><rect x="{1080 if ok else 1090}" y="{y+13}" width="{56 if ok else 46}" height="26" rx="13" fill="{"#DDF3E1" if ok else "#FFF0C2"}"/><text class="b" x="{1108 if ok else 1113}" y="{y+31}" text-anchor="middle" font-size="14" fill="{"#1B6B34" if ok else "#7A5300"}">{c}</text></g>')
o=marks; msg='<g class="b" font-size="22" fill="#2B1030">'+''.join(msg)+'</g>'
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" role="img" aria-label="BriefReady. Your client said simple website. Now what?"><title>BriefReady</title><style>@font-face{{font-family:H;font-weight:200 800;src:url(data:font/woff2;base64,{H})}}@font-face{{font-family:B;font-weight:300 900;src:url(data:font/woff2;base64,{B})}}.h{{font-family:H,sans-serif;font-weight:750;letter-spacing:-.02em}}.b{{font-family:B,sans-serif;font-weight:520}}
.m{{transform-box:fill-box;transform-origin:left;animation:m 12s cubic-bezier(.2,.8,.2,1) infinite both}}@keyframes m{{0%{{transform:scaleX(0)}}5%,94%{{transform:none;opacity:1}}100%{{opacity:0}}}}
.t{{stroke-dasharray:1 1;animation:t 12s cubic-bezier(.4,0,.1,1) infinite both}}@keyframes t{{0%{{stroke-dashoffset:1}}7%,94%{{stroke-dashoffset:0;opacity:1}}100%{{opacity:0}}}}
.r{{animation:r 12s cubic-bezier(.2,.8,.2,1) infinite both}}@keyframes r{{0%{{opacity:.12;transform:translateX(14px)}}5%,94%{{opacity:1;transform:none}}100%{{opacity:.12}}}}
@media(prefers-reduced-motion:reduce){{*{{animation:none!important}}}}</style><rect width="1200" height="400" rx="18" fill="#2B1030"/><text class="h" x="56" y="104" font-size="30" fill="#FFD24A">BriefReady</text><g class="h" font-size="52" fill="#fff"><text x="56" y="172">Your client said</text><text x="56" y="226">“simple website.”</text><text x="56" y="280">Now what?</text></g><g class="b" font-size="18" fill="#EBDDEE"><text x="56" y="322">Every line of the brief points back</text><text x="56" y="346">to the client’s own words.</text></g>
<path d="M552 96h270a14 14 0 0 1 14 14v124a14 14 0 0 1 -14 14H566l-26 18 0-156a14 14 0 0 1 12-14z" fill="#DDF3E1"/>{''.join(o)}{msg}{''.join(r)}</svg>'''
(R/'docs/banner.svg').write_text(svg); print(len(svg)//1024,'KB')
