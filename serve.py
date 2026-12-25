"""Opens the prototype at http://localhost:4174/compare.html, on this computer only.
The plain Python server drops files when a page asks for many at once, so this one lets more of them wait."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ThreadingHTTPServer.request_queue_size = 128
ThreadingHTTPServer(("127.0.0.1", 4174), partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).parent))).serve_forever()
