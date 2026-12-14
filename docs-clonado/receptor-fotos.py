"""Receptor local: guarda en OUT los JPG que le manda la pestaña de Instagram (POST /save?name=<id>-<n>.jpg)."""
import re
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)
NAME = re.compile(r"^[a-z0-9-]+-\d+\.jpg$")


class H(BaseHTTPRequestHandler):
    def cors(self):
        self.send_header("Access-Control-Allow-Origin", "https://www.instagram.com")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Private-Network", "true")

    def do_OPTIONS(self):
        self.send_response(204)
        self.cors()
        self.end_headers()

    def do_GET(self):
        page = b"""<!doctype html><title>receptor fotos</title><pre id=l>esperando fotos...</pre><script>
addEventListener('message', async (e) => {
  if (e.origin !== 'https://www.instagram.com') return;
  const { name, buf } = e.data || {};
  const r = await fetch('/save?name=' + encodeURIComponent(name), { method: 'POST', body: buf });
  const t = await r.text();
  document.getElementById('l').textContent += '\\n' + t;
  e.source.postMessage({ name, status: r.status }, e.origin);
});
if (window.opener) window.opener.postMessage({ ready: true }, 'https://www.instagram.com');
</script>"""
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(page)

    def do_POST(self):
        q = parse_qs(urlparse(self.path).query)
        name = q.get("name", [""])[0]
        body = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        if urlparse(self.path).path == "/save" and NAME.match(name) and body[:2] == b"\xff\xd8":
            (OUT / name).write_bytes(body)
            code, msg = 200, f"ok {name} {len(body)}"
        elif urlparse(self.path).path == "/ping":
            code, msg = 200, "pong"
        else:
            code, msg = 400, "bad"
        print(code, msg, flush=True)
        self.send_response(code)
        self.cors()
        self.end_headers()
        self.wfile.write(msg.encode())

    def log_message(self, *a):
        pass


ThreadingHTTPServer(("127.0.0.1", 8765), H).serve_forever()
