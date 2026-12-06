#!/usr/bin/env python3
"""Zet de gegevens voor zoekmachines en voor het delen van links goed in elke pagina, en maakt sitemap.xml en robots.txt.
Draaien in de map website, na een wijziging aan pagina's of onderwerpen (vóór stempel.py):  python3 seo.py

Per pagina: titel, beschrijving, vast adres (canonical), deelgegevens (Open Graph) en of Google de pagina mag tonen.
Alles tussen <!-- seo --> en <!-- /seo --> in de <head> wordt door dit script geschreven: daar niet met de hand in werken.
Pagina's met een ?-adres (één onderwerp) krijgen hun vaste adres en beschrijving van de JavaScript."""
import datetime, html, json, re
from pathlib import Path

BASIS = 'https://oefenlab.com/'
ROOT = Path(__file__).resolve().parent
PLAATJE = BASIS + 'assets/img/og.png'

# pad: (titel, beschrijving, tonen in Google, vast adres in de html)
PAGINAS = {
    'index.html': ('Oefenlab · Gratis oefenen voor je CCVX-tentamen',
                   'Gratis oefenen voor het CCVX-tentamen Wiskunde A: korte lessen, oefenen per onderwerp en '
                   'complete oefententamens met antwoordmodel. Zonder account.', True, True),
    'over.html': ('Over Oefenlab', 'Wat Oefenlab is, voor wie het is en hoe het is gemaakt.', True, True),
    'faq.html': ('Veelgestelde vragen · Oefenlab',
                 'Antwoorden op veelgestelde vragen over Oefenlab en het CCVX-tentamen Wiskunde A.', True, True),
    'privacy.html': ('Privacy · Oefenlab', 'Hoe Oefenlab met je gegevens omgaat: je voortgang blijft in je eigen browser.', True, True),
    '404.html': ('Pagina niet gevonden · Oefenlab', 'Deze pagina bestaat niet (meer).', False, False),
    'blog.html': ('Blog · Oefenlab', 'Tips en uitleg voor je CCVX-tentamen.', False, True),
    'login.html': ('Inloggen · Oefenlab', 'Log in om te oefenen.', False, True),
    'begeleider.html': ('Leerlingen · Oefenlab', 'Overzicht voor begeleiders.', False, True),
    'wiskunde-a/index.html': ('CCVX Wiskunde A oefenen · Oefenlab',
                              'Oefen gratis voor het CCVX-tentamen Wiskunde A: alle zes onderdelen, met uitleg, '
                              'echte tentamenvragen en eindeloos extra oefensommen.', True, True),
    'wiskunde-a/leren.html': ('Lessen CCVX Wiskunde A · Oefenlab',
                              'Korte, interactieve lessen voor het CCVX-tentamen Wiskunde A: eerst snappen, dan oefenen.', True, True),
    'wiskunde-a/onderwerpen.html': ('Oefenen per onderwerp · CCVX Wiskunde A · Oefenlab',
                                    'Oefen gericht één onderwerp van het CCVX-tentamen Wiskunde A, zoals differentiëren, '
                                    'de binomiale verdeling of hypothesetoetsen, met tentamenvragen en extra oefensommen.', True, True),
    'wiskunde-a/tentamens.html': ('Oefententamens CCVX Wiskunde A · Oefenlab',
                                  'Maak de voorbeeldtentamens Wiskunde A van de CCVX, met hulp of voor het echt met de klok, '
                                  'en kijk jezelf na met het antwoordmodel.', True, True),
    'wiskunde-a/naslag.html': ('Naslag CCVX Wiskunde A: uitleg per onderwerp · Oefenlab',
                               'Lees per onderwerp van het CCVX-tentamen Wiskunde A na hoe het werkt: de aanpak in stappen, '
                               'een voorbeeld en de valkuil.', True, True),
    'wiskunde-a/voortgang.html': ('Je voortgang · Wiskunde A · Oefenlab', 'Je voortgang in Wiskunde A.', False, True),
    # ?-adressen: titel en beschrijving zijn de standaard, de JavaScript maakt ze per onderwerp precies
    'wiskunde-a/onderwerp.html': ('Oefenen · CCVX Wiskunde A · Oefenlab',
                                  'Tentamenvragen en extra oefensommen voor één onderwerp van het CCVX-tentamen Wiskunde A.', True, False),
    'wiskunde-a/oefenen.html': ('Oefenen · CCVX Wiskunde A · Oefenlab',   # stuurt door, behalve het bèta-tentamen
                                'Oefen voor het CCVX-tentamen Wiskunde A.', False, False),
    'wiskunde-a/tentamen.html': ('Oefententamen · CCVX Wiskunde A · Oefenlab',
                                 'Een voorbeeldtentamen Wiskunde A van de CCVX maken en nakijken.', True, False),
}

def adres(pad):
    return BASIS + (pad[:-len('index.html')] if pad.endswith('index.html') else pad)

def blok(pad, titel, besch, tonen, vast):
    e = lambda s: html.escape(s, quote=True)
    r = ['<!-- seo -->']
    if vast and tonen: r.append(f'<link rel="canonical" href="{adres(pad)}">')
    if not tonen: r.append('<meta name="robots" content="noindex">')
    r += ['<meta property="og:type" content="website">', '<meta property="og:site_name" content="Oefenlab">',
          '<meta property="og:locale" content="nl_NL">', f'<meta property="og:title" content="{e(titel)}">',
          f'<meta property="og:description" content="{e(besch)}">']
    if vast: r.append(f'<meta property="og:url" content="{adres(pad)}">')
    r += [f'<meta property="og:image" content="{PLAATJE}">', '<meta property="og:image:width" content="1200">',
          '<meta property="og:image:height" content="630">', '<meta name="twitter:card" content="summary_large_image">']
    if pad == 'index.html':
        ld = {'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'Oefenlab', 'url': BASIS, 'inLanguage': 'nl',
              'description': besch}
        r.append(f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>')
    r.append('<!-- /seo -->')
    return '\n'.join(r)

for pad, (titel, besch, tonen, vast) in PAGINAS.items():
    f = ROOT / pad; t = f.read_text(encoding='utf8')
    t = re.sub(r'\n?<!-- seo -->.*?<!-- /seo -->', '', t, flags=re.S)
    t = re.sub(r'<title>.*?</title>', f'<title>{html.escape(titel, quote=False)}</title>', t, count=1, flags=re.S)
    m = re.search(r'<meta name="description" content="[^"]*">', t)
    if m: t = t[:m.start()] + f'<meta name="description" content="{html.escape(besch, quote=True)}">' + t[m.end():]
    else: t = t.replace('</title>', f'</title>\n<meta name="description" content="{html.escape(besch, quote=True)}">', 1)
    m = re.search(r'<meta name="description" content="[^"]*">', t)
    t = t[:m.end()] + '\n' + blok(pad, titel, besch, tonen, vast) + t[m.end():]
    f.write_text(t, encoding='utf8')

# sitemap: de vaste pagina's die Google mag tonen, plus elk onderwerp
vak = (ROOT / 'content/wiskunde-a/vak.js').read_text(encoding='utf8')
blokv = vak[vak.index('vaardigheden'):]
onderwerpen = list(dict.fromkeys(re.findall(r"^\s{2,4}'?([a-z][\w-]*)'?: \{\s*onderdeel:", blokv, flags=re.M)))
urls = [adres(p) for p, (_, _, tonen, vast) in PAGINAS.items() if tonen and vast]
urls += [f'{BASIS}wiskunde-a/onderwerp.html?v={v}' for v in onderwerpen]
vandaag = datetime.date.today().isoformat()
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f'  <url><loc>{u}</loc><lastmod>{vandaag}</lastmod></url>\n' for u in urls) + '</urlset>\n', encoding='utf8')
(ROOT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {BASIS}sitemap.xml\n', encoding='utf8')
print(f'{len(PAGINAS)} pagina\'s, sitemap met {len(urls)} adressen ({len(onderwerpen)} onderwerpen)')
