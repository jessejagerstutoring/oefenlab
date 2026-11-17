# Browsertest: klikt alle lessen door en test de keuze 'eerst de les of meteen oefenen' in de trainer.
# Draaien: start in de map website een server zonder accounts (lege sleutels in config.js), bijvoorbeeld
#   python3 -m http.server 8765
# en daarna: python3 tests/browser_lessen.py <map voor schermafdrukken>   (nodig: pip install playwright, en Google Chrome)
import sys, json
from playwright.sync_api import sync_playwright
BASE = 'http://localhost:8765/wiskunde-a/'
fouten = []
with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless=True)
    pg = br.new_page(viewport={'width': 1100, 'height': 900})
    pg.on('pageerror', lambda e: fouten.append(f'JS-fout: {e}'))
    pg.on('console', lambda m: fouten.append(f'console: {m.text}') if m.type == 'error' and 'favicon' not in m.text else None)
    pg.goto(BASE + 'leren.html'); pg.wait_for_timeout(800)
    ids = pg.evaluate('Object.keys(VAK.vaardigheden)')
    stats = {'kaarten': 0, 'opdrachten': 0, 'laat_zien': 0, 'beurten': 0}
    for vid in ids:
        pg.goto(BASE + f'leren.html?v={vid}'); pg.wait_for_selector('.les-kaart')
        n = pg.evaluate('maakLes(new URLSearchParams(location.search).get("v")).kaarten.length')
        for i in range(n):
            stats['kaarten'] += 1
            t = pg.evaluate(f'maakLes("{vid}").kaarten[{i}].t')
            if t == 'speel' and pg.locator('#les-controleer').count():
                stats['opdrachten'] += 1
                pg.click('#les-controleer'); pg.wait_for_timeout(60)
                if 'ok' not in (pg.get_attribute('#les-fb', 'class') or ''):
                    pg.click('#les-controleer'); pg.wait_for_timeout(60)
                    pg.click('#les-toon'); stats['laat_zien'] += 1; pg.wait_for_timeout(60)
                if 'ok' not in (pg.get_attribute('#les-fb', 'class') or ''): fouten.append(f'{vid}: opdracht na "Laat zien" niet goed')
            if t == 'beurt':
                stats['beurten'] += 1
                for _ in range(12):
                    if not pg.is_disabled('#les-verder'): break
                    stap = pg.locator('.les-stap').last
                    opts = stap.locator('.opt:not([disabled])')
                    if opts.count():
                        opts.first.click(); pg.wait_for_timeout(60)
                    elif stap.locator('input:not([disabled])').count():
                        stap.locator('input').fill('123456789'); stap.locator('form button').click(); pg.wait_for_timeout(40)
                        stap.locator('form button').click(); pg.wait_for_timeout(40)
                        stap.locator('.les-fb button').click(); pg.wait_for_timeout(60)
                if pg.is_disabled('#les-verder'): fouten.append(f'{vid}: jouw beurt niet af te ronden')
            if t == 'voorbeeld':
                while pg.locator('#les-regel').is_visible(): pg.click('#les-regel')
                if pg.locator('.les-regels li[hidden]').count(): fouten.append(f'{vid}: niet alle regels zichtbaar')
            if t == 'klaar': break
            if pg.is_disabled('#les-verder'): fouten.append(f'{vid}: kaart {i+1} ({t}) blokkeert'); break
            pg.click('#les-verder'); pg.wait_for_timeout(40)
        if pg.evaluate(f'!((JSON.parse(localStorage.getItem("oefenlab:v1")||"{{}}").courses||{{}})["wiskunde-a-lessen"]||{{prefs:{{}}}}).prefs.klaar?.["{vid}"]'):
            fouten.append(f'{vid}: les niet als gevolgd opgeslagen')
    # lijst toont vinkjes
    pg.goto(BASE + 'leren.html'); pg.wait_for_timeout(500)
    af = pg.locator('.les-card.af').count()
    # keuze in de trainer: nieuwe vaardigheid zonder les -> keuze; met les gevolgd -> meteen oefenen
    pg.evaluate('(()=>{const d=JSON.parse(localStorage.getItem("oefenlab:v1"));delete d.courses["wiskunde-a-lessen"].prefs.klaar["gebroken"];localStorage.setItem("oefenlab:v1",JSON.stringify(d));})()')
    pg.goto(BASE + 'oefenen.html?o=algebra'); pg.wait_for_selector('[data-topic="gebroken"]')
    pg.click('[data-topic="gebroken"]'); pg.wait_for_timeout(300)
    keuze = pg.locator('#les-keuze[open]').count()
    pg.screenshot(path=sys.argv[1] + '/keuze.png')
    pg.click('#lk-go'); pg.wait_for_timeout(500)
    oefent = pg.locator('#v-practice:not([hidden])').count()
    pg.goto(BASE + 'oefenen.html?o=algebra'); pg.wait_for_selector('[data-topic="gebroken"]')
    pg.click('[data-topic="gebroken"]'); pg.wait_for_timeout(300)
    tweede = pg.locator('#les-keuze[open]').count()
    pg.goto(BASE + 'oefenen.html?o=sinus'); pg.wait_for_selector('[data-topic="sin-abcd"]')
    pg.click('[data-topic="sin-abcd"]'); pg.wait_for_timeout(300)
    na_les = pg.locator('#les-keuze[open]').count()
    pg.goto(BASE + 'index.html'); pg.wait_for_timeout(600)
    banner = pg.locator('.pad-stap').first.inner_text() if pg.locator('.pad-stap').count() else ''
    br.close()
print(json.dumps(stats), f'| lijst: {af} vinkjes van {len(ids)}')
print(f'keuze bij nieuwe vaardigheid: {keuze} | na "meteen oefenen" in oefenscherm: {oefent} | tweede keer geen keuze: {tweede == 0} | na gevolgde les geen keuze: {na_les == 0}')
print('vakoverzicht, stap 1:', banner.replace(chr(10), ' / ')[:160])
print(f'{len(fouten)} fouten'); [print(' -', f) for f in fouten[:30]]
