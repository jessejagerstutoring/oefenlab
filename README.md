# Oefenlab · CCVX Oefenen

Oefenplatform voor de tentamens van de CCVX. Klaar: Wiskunde A, met alle zes onderdelen, korte interactieve lessen,
naslag en een volledig oefententamen. De werkwijze en de begrippen staan in `docs/methode.md` en `GLOSSARY.md` in de privé-repo.

## Openen

- **Online:** https://jessejagerstutoring.github.io/oefenlab/ (gratis, zonder account; drie routes: Leren, Oefenen per onderwerp, Tentamens oefenen; voorbeeldtentamens: bron CCVX)
- **Lokaal:** start een webserver in deze map (`python3 -m http.server`) en open `index.html`. Laat je in
  `assets/js/config.js` de Supabase-sleutels leeg, dan werkt alles zonder account.

## Hoe het in elkaar zit

Alles volgt dezelfde lijn: **voorbeeldtentamens opknippen → elke deelvraag labelen → vaardigheden en vraagsoorten →
bouwers per vraagsoort → tentamenopgaven en oefententamen → dekking controleren** (zie `docs/methode.md`).

```
analyse/<vak>/                    (privé, niet online: tentamenteksten en de inventarisatie)
  labels/, inventarisatie.json    elke deelvraag van elk voorbeeldtentamen, met de hand gelabeld
  vaardigheden.json, RAPPORT.md   eindterm → leerstofonderwerp → vaardigheid; tellingen en blauwdruk

website/
  index.html, over.html, ...      openbare pagina's
  <vak>/index.html                overzicht van het vak: onderdelen en "werk hier eerst aan"
  <vak>/oefenen.html?o=<id>       de trainer voor één onderdeel; ?o=tentamen geeft een oefententamen
  <vak>/voortgang.html            mijn voortgang per vaardigheid
  <vak>/naslag.html               uitleg om terug te lezen, één artikel per vaardigheid
  <vak>/leren.html                korte lessen per vaardigheid: idee, grafiek, voorbeeld, jouw beurt (echte som), onthoud dit
  begeleider.html                 overzicht van alle leerlingen (alleen voor begeleiders)
  content/gedeeld.js              rekenhulpjes, stappen, antwoordcontrole, maakOnderdeel, maakTentamen, toonAan
  content/<vak>/vak.js            onderdelen en vaardigheden met uitleg
  content/<vak>/examenanalyse.js  tellingen uit de inventarisatie (gegenereerd, geen tentamentekst)
  content/<vak>/<onderdeel>.js    de bouwers per onderdeel; meldt zich aan als ONDERDEEL['<id>']
  content/<vak>/tentamenopgaven.js  hele opgaven met een verhaal en deelvragen
  content/<vak>/naslag.js         de naslagartikelen
  content/lessen.js               bouwt per vaardigheid een les; LES_SPEEL: welke grafiek en welke opdracht
  assets/js/les.js                de lesspeler en de 15 interactieve grafieken
  assets/js/kies.js               kiest op de oefenpagina welk onderdeel (of oefententamen) draait
  assets/js/trainer.js            de trainer: menu, uitleg, stappen, feedback, tentamenopgaven en oefententamen
  assets/js/overzicht.js          het vakoverzicht en mijn voortgang
  assets/js/progress.js           voortgang (browser, en account als je bent ingelogd)
  assets/js/account.js            inloggen, account maken, uitloggen
  supabase/schema.sql             database en beveiligingsregels voor Supabase
  tests/                          rekenen alle sommen na en controleren de dekking
```

- **Vaardigheden zijn de kern.** Elke oefensom hoort bij precies één vaardigheid uit `vak.js`. Daaraan hangen de
  uitleg, de naslag, de voortgang ("kan ik", "bijna", "lastig") en de tellingen uit de inventarisatie.
- **Inhoud en app zijn gescheiden.** Een onderdeel levert bouwers aan via `maakOnderdeel()`; de trainer weet niets van
  wiskunde. Alle inhoudsbestanden van een vak staan samen op `oefenen.html`.
- **Geen tentamentekst online.** Alle sommen en opgaven zijn eigen werk met dezelfde opbouw als de tentamenvragen
  (docs/adr/0001 in de privé-repo).
- **Nieuw vak:** volg de checklist in `docs/methode.md`; zet het vak in `assets/js/config.js` (OEFENLAB_VAKKEN) en maak
  een map `<vak>/` met dezelfde vier pagina's.

## Stijl

De stijl (kleuren, letters, knoppen, toon) en een startprompt voor nieuwe apps in dezelfde stijl staan in `STIJLGIDS.md`.

## Testen

Vanuit de map `website`:

```
node tests/algebra.test.mjs
node tests/onderdelen.test.mjs
node tests/dekking.test.mjs
node tests/lessen.test.mjs
```

De eerste twee maken samen ruim 27.000 sommen en deelvragen op alle niveaus. Ze controleren:

- dat elke meerkeuzestap precies één goed antwoord heeft;
- dat de eindantwoorden de vergelijking echt oplossen;
- dat hellingen kloppen met de grafiek;
- dat de app het juiste antwoord ook goedkeurt, als breuk én netjes afgerond;
- bij elke som met een eigen controle (`verify`) dat het antwoord op een andere manier narekent.

`dekking.test.mjs` legt alle vraagsoorten uit de inventarisatie naast de bouwers en tentamenopgaven, en meldt
vaardigheden zonder bouwer of naslag (alleen in de privé-repo, waar `analyse/` staat). `lessen.test.mjs` loopt alle lessen na: elke controlevraag precies één goed antwoord, elke grafiek-opdracht oplosbaar
met de schuifjes, en geen NaN in de grafieken. `browser_lessen.py` klikt in een echte browser alle lessen door.
Draai ze na elke wijziging aan de inhoud.

## Voortgang en accounts

Alle voortgang loopt via `Voortgang` in `progress.js`: per vaardigheid, de beste score per oefententamen, en waar de leerling was gebleven.

- **Zonder account:** de voortgang blijft in de browser van de leerling.
- **Met account:** de voortgang staat in Supabase en is op elk apparaat hetzelfde.
  - Wie voor het eerst inlogt, neemt de voortgang mee die al op dat apparaat stond.
  - Bij uitloggen wordt de browser leeggemaakt, zodat de volgende leerling op een gedeelde computer niet verdergaat met andermans voortgang.

### Accounts aanzetten (eenmalig)

1. Maak een gratis account op https://supabase.com en daarna een nieuw project. Kies een regio in Europa, bijvoorbeeld Frankfurt.
2. Ga naar **SQL Editor → New query**, plak de inhoud van `supabase/schema.sql` en klik **Run**.
3. Ga naar **Authentication → URL Configuration**:
   - zet **Site URL** op `https://jessejagerstutoring.github.io/oefenlab/`;
   - voeg datzelfde adres toe bij **Redirect URLs**, met `**` erachter.
4. Ga naar **Authentication → Sign In / Providers → Email** en kies hoe leerlingen hun account bevestigen. Zie "Let op" hieronder.
5. Ga naar **Project Settings → API**. Kopieer de **Project URL** en de **anon public**-sleutel naar `assets/js/config.js`. Gebruik nooit de `service_role`-sleutel.
6. Zet de wijziging online (zie hieronder), maak op de site je eigen account aan en maak jezelf begeleider in de SQL Editor:
   ```sql
   update public.profiles set role = 'begeleider' where email = 'jouw@email.nl';
   ```
   Na opnieuw inloggen staat **Overzicht leerlingen** in je menu.

**Let op:** de standaard e-mail van Supabase verstuurt maar een paar mails per uur. Dat is genoeg om te testen, maar niet als veel leerlingen tegelijk een account maken.

- **Zet "Confirm email" uit.** Leerlingen kunnen dan meteen inloggen. Nadeel: een verkeerd getypt e-mailadres wordt niet opgemerkt, en wachtwoord vergeten werkt dan alleen voor een juist adres.
- **Of stel eigen e-mail in.** Dat kan via **Authentication → Emails → SMTP Settings**, bijvoorbeeld met een gratis Resend- of Brevo-account.

**Privacy:** je bewaart de voornaam, het e-mailadres en de voortgang van leerlingen. Een leerling ziet alleen zijn eigen gegevens. Alleen een begeleider ziet alles. Wil een leerling zijn account laten verwijderen, dan doe je dat in Supabase via **Authentication → Users**. De voortgang verdwijnt dan automatisch mee.

## Online zetten

De website staat in een eigen openbare repo, `jessejagerstutoring/oefenlab`, en GitHub Pages zet hem automatisch online. Na een wijziging, vanuit de hoofdmap van het project:

```
git subtree push --prefix=website oefenlab main
```

Na een minuut of twee staat de nieuwe versie online.

## Na elke wijziging: versiestempel

`python3 stempel.py` (in de map website) zet achter elk eigen .css- en .js-bestand een versie (`?v=…`). Zo laadt
de browser nooit een oude stijl bij nieuwe scripts. Draai het na elke wijziging en vóór het online zetten.
