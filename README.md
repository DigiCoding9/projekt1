# London Fotospaziergang

Mobile Website für einen ca. 4-stündigen Foto-Spaziergang durch London – von **Victoria Station** bis zur **Tower Bridge** (ca. 10 km).

## Funktionen

- 15 Fotospots als Liste mit Checkboxen (Fortschritt wird im Browser gespeichert)
- Google Map mit allen Spots und der Fußgänger-Route
- Beispielfoto je Spot (Wikimedia Commons) zum Wiedererkennen vor Ort – auch im Karten-Popup
- Fortschrittsbalken, Fototipps und Richtzeiten je Spot
- „Navigation“-Link pro Spot und Gesamtroute in der Google-Maps-App
- Design in den britischen Farben (Navy, Rot, Weiß); mobil mit Tabs, am Desktop Liste und Karte nebeneinander

## Route

Victoria Station → Buckingham Palace → St James's Park → Horse Guards Parade → Trafalgar Square → Rote Telefonzellen/Big Ben → Westminster Bridge → London Eye → Golden Jubilee Bridges → South Bank → Millennium Bridge → St Paul's Cathedral → Leadenhall Market → Tower of London → Tower Bridge

Spots bearbeiten: [spots.js](spots.js)

## Google Maps API-Key

Die eingebettete Karte benötigt einen Google-Maps-API-Key mit aktivierter **Maps JavaScript API** und **Directions API**.

- Entweder in [config.js](config.js) eintragen (Key per HTTP-Referrer auf die eigene Domain beschränken!),
- oder die Seite einmalig mit `?key=DEIN_KEY` aufrufen – der Key wird dann nur lokal im Browser gespeichert.

Ohne Key funktionieren Liste, Checkboxen und die Links zu Google Maps trotzdem.

## Starten / Hosten

Reine statische Seite ohne Build-Schritt: `index.html` im Browser öffnen oder z. B. über GitHub Pages veröffentlichen (Settings → Pages → Branch `main`).
