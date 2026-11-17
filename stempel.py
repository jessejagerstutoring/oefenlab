#!/usr/bin/env python3
"""Zet achter elk eigen .css- en .js-bestand in de HTML een versie (?v=<kort kenmerk van de inhoud>).
Zo haalt de browser na een wijziging altijd de nieuwe versie op en nooit een oude stijl bij nieuwe scripts.
Draaien in de map website, na elke wijziging en vóór het online zetten:  python3 stempel.py
config.js krijgt geen stempel (die verschilt per server)."""
import hashlib, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
pat = re.compile(r'''((?:src|href)=")([^"?#]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(")''')
gewijzigd = 0
for html in sorted(ROOT.rglob('*.html')):
    tekst = html.read_text(encoding='utf8')
    def stempel(m):
        pad = m.group(2)
        if pad.startswith(('http:', 'https:', '//')) or pad.endswith('config.js'):
            return m.group(0)
        bestand = (html.parent / pad).resolve()
        if not bestand.exists():
            return m.group(0)
        v = hashlib.sha1(bestand.read_bytes()).hexdigest()[:8]
        return f'{m.group(1)}{pad}?v={v}{m.group(3)}'
    nieuw = pat.sub(stempel, tekst)
    if nieuw != tekst:
        html.write_text(nieuw, encoding='utf8'); gewijzigd += 1
print(f'{gewijzigd} pagina\'s bijgewerkt')
