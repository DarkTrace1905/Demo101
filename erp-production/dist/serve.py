#!/usr/bin/env python3
"""
Bolt Production Flow — local server
Run this to serve the app on your network so phones can install it as a PWA.
Requires Python 3 (already installed on macOS/Linux; get it from python.org on Windows).
"""
import http.server, socketserver, os, socket, webbrowser, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
DIR  = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIR, **kwargs)
    def log_message(self, *_):
        pass  # quiet mode

def local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('8.8.8.8', 80))
        return s.getsockname()[0]
    except Exception:
        return '127.0.0.1'
    finally:
        s.close()

ip = local_ip()
print()
print("  ╔══════════════════════════════════════════════╗")
print("  ║       Bolt Production Flow  —  running       ║")
print("  ╠══════════════════════════════════════════════╣")
print(f"  ║  This computer  →  http://localhost:{PORT}      ║")
print(f"  ║  Your network   →  http://{ip}:{PORT}   ║")
print("  ╠══════════════════════════════════════════════╣")
print("  ║  Android: open the network URL in Chrome,    ║")
print("  ║           tap ⋮ → 'Add to Home screen'       ║")
print("  ║  iPhone:  open the URL in Safari,            ║")
print("  ║           tap □↑ → 'Add to Home Screen'      ║")
print("  ╠══════════════════════════════════════════════╣")
print("  ║  Phone and computer must be on the same WiFi ║")
print("  ║  Press Ctrl+C to stop the server             ║")
print("  ╚══════════════════════════════════════════════╝")
print()

try:
    with socketserver.TCPServer(('', PORT), Handler) as httpd:
        httpd.allow_reuse_address = True
        webbrowser.open(f'http://localhost:{PORT}')
        httpd.serve_forever()
except KeyboardInterrupt:
    print('\n  Server stopped.')
except OSError as e:
    print(f'\n  Error: {e}')
    print(f'  Try a different port:  python serve.py 9000')
