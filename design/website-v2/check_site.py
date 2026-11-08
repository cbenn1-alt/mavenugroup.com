from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
ROOT=Path(__file__).resolve().parent
PAGES=["","solutions","industries","platforms","approach","company","investors","contact","privacy","terms"]
class Audit(HTMLParser):
    def __init__(self): super().__init__();self.refs=[];self.meta=[];self.title=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="title":self.title=True
        for k in ("href","src"):
            if k in a:self.refs.append(a[k])
        if tag=="meta" and a.get("name")=="robots":self.meta.append(a.get("content",""))
def main():
    missing=[]
    for slug in PAGES:
        f=ROOT/slug/"index.html" if slug else ROOT/"index.html"
        if not f.is_file():missing.append(str(f));continue
        a=Audit();a.feed(f.read_text(encoding="utf-8"))
        assert a.title and "noindex,nofollow" in a.meta, f"review metadata missing: {f}"
        for value in a.refs:
            part=urlsplit(value)
            if part.scheme or value.startswith(("#","//")):continue
            path=unquote(part.path)
            if not path:continue
            target=(f.parent/path)
            if target.is_dir():target=target/"index.html"
            if not target.is_file():missing.append(f"{f}: {value}")
    assert not missing, "Missing targets:\n"+"\n".join(missing)
    css=(ROOT/"assets/styles.css").read_text()
    js=(ROOT/"assets/main.js").read_text()
    assert "prefers-reduced-motion" in css
    assert "mailto:" in js and "FormData" in js
    print(f"PASS: {len(PAGES)} pages, local links, noindex metadata, interaction assets")
if __name__=="__main__":main()
