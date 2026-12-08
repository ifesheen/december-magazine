"""Tiny no-cache static server for previewing the magazine locally.
Usage: python3 -B tools/serve.py [port] [directory]"""
import os, sys, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
port = int(sys.argv[1]) if len(sys.argv) > 1 else 4214
root = sys.argv[2] if len(sys.argv) > 2 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
class H(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.mjs': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml'}
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def log_message(self, *a): pass
class Server(ThreadingHTTPServer):
    # The page asks for ~30 scripts plus images at once; the default backlog of 5
    # resets some of those connections and the magazine fails to start.
    request_queue_size = 128
Server(('127.0.0.1', port), functools.partial(H, directory=root)).serve_forever()
