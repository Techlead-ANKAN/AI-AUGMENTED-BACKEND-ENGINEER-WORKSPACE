"""Run with Python 3 after editing the subject HTML files. No packages required."""
from html.parser import HTMLParser
from pathlib import Path
import json
class Collector(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path, self.entries, self.active = path, [], None
        self.feed(path.read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "body":
            self.name = a["data-name"]
        if tag == "article":
            self.active = dict(subject=self.name, group=a["data-group"], url=self.path.name+"#"+a["id"],
                               aliases=a.get("data-aliases",""), title="", snippet="", text=a["data-short"]+" ",project=False)
            self.field = "text"
        elif self.active and tag == "h2":
            self.field = "title"
        elif self.active and a.get("class")=="evidence":
            self.active["project"] = True
        elif self.active and tag=="p":
            self.field = "text" if self.active["snippet"] else "snippet"
            if a.get("class") == "evidence":
                self.active["project"] = True
    def handle_data(self, data):
        if self.active:
            self.active[self.field] += data+" "
    def handle_endtag(self, tag):
        if tag in ("p","h2"):
            self.field = "text"
        if tag == "article":
            for k,v in self.active.items():
                if isinstance(v,str):
                    self.active[k]=" ".join(v.split())
            self.entries.append(self.active)
            self.active = None

if __name__ == "__main__":
    folder = Path(__file__).resolve().parent
    entries=[entry for path in sorted(folder.parents[1].glob("*.library.html"))
             for entry in Collector(path).entries]
    if len({x["url"] for x in entries}) != len(entries) or not entries:
        raise ValueError("Missing content or duplicate anchor")
    (folder/"search-index.js").write_text("window.ATLAS="+json.dumps(entries,ensure_ascii=True)+";\n",encoding="utf-8")
    print(f"Indexed {len(entries)} entries")

