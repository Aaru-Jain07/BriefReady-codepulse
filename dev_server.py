"""Starts BriefReady on your laptop: python dev_server.py  (needs Node 20 or newer)"""
import os, shutil, subprocess, sys, threading, webbrowser
os.chdir(os.path.dirname(os.path.abspath(__file__)))
node = shutil.which('node')
if not node: sys.exit('Node is not installed. Get it from https://nodejs.org and run this again.')
port = os.environ.setdefault('PORT', '8787')
threading.Timer(1.2, lambda: webbrowser.open(f'http://localhost:{port}')).start()
try: subprocess.run([node, 'server.js'])
except KeyboardInterrupt: pass
