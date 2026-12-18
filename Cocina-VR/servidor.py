from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

class Cocina(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path not in ('/', '/Cocina.html'):
            return self.send_error(404)
        data = Path(__file__).with_name('Cocina.html').read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(data)

if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 8765), Cocina) as server:
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
