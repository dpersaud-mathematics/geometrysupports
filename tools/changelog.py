#!/usr/bin/env python3
"""Rebuild changelog.json (the backup list for the secret change-log page) from git history."""
import json, subprocess
out = subprocess.run(['git', 'log', '--format=%H%x1f%aI%x1f%s%x1f%b%x1e'], capture_output=True, text=True, check=True).stdout
log = []
for rec in out.split('\x1e'):
    rec = rec.strip()
    if not rec: continue
    h, t, s, b = (rec.split('\x1f') + [''])[:4]
    body = [l.strip() for l in b.splitlines() if l.strip() and not l.startswith(('Co-Authored-By', 'Claude-Session'))]
    log.append({'h': h, 't': t, 's': s, 'b': body})
json.dump(log, open('changelog.json', 'w'), ensure_ascii=False, indent=0)
print(len(log), 'commits')
