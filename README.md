# Chris 50 Photobooth

Mobiele photobooth voor **Chris 50 — Dat verdient een feestje!**

## Wat kan de app?
- Foto maken met de camera of selecteren uit de fotobibliotheek
- Automatisch uitsnijden naar staand fotoformaat (54 × 82 mm verhouding)
- Transparant zwart-goud feestframe over de foto plaatsen
- Resultaat als 638 × 969 px JPG delen of downloaden
- Een eigen transparante PNG als tijdelijk alternatief frame kiezen

De verwerking gebeurt lokaal in je browser. Geen accounts, backend, tracking of uploads.

## Deployen

Een statische website, zonder dependencies of buildstap. Importeer deze repository in Vercel, kies **Other**, laat **Build Command** leeg en stel de **Output Directory** in op `.`. Via een HTTPS-URL werkt de iPhone-camera.

## Foto's printen

1. Open de webapp op je iPhone (eventueel via 'Zet op beginscherm' in Safari).
2. Maak of kies een foto en controleer de compositie.
3. Tik op **Deel / bewaar foto** en bewaar de afbeelding in Foto's.
4. Open **HeyPhoto**, selecteer de foto en print met de SilverGear mini-fotoprinter.

**Let op:** rechtstreeks printen naar HeyPhoto vanuit de browser is niet geïmplementeerd; dat blijft een handmatige stap. Test de afdruk en uitsnede vooraf op de echte printer.

## Techniek

- `index.html`: complete UI en client-side Canvas-compositie
- `frame.svg`: schaalbare transparante overlay in Chris 50-stijl
- Browserbestandskiezer met cameracapture; gedrag verschilt per browser
- Eigen frames blijven alleen actief tijdens de huidige browsersessie

### Bekende beperkingen
- Automatisch centreren en bijsnijden; de uitsnede kan nog niet handmatig verschoven worden.
- Live camera preview met countdown of retake-flow is nog niet aanwezig.
- Printkwaliteit en HeyPhoto-compatibiliteit moeten nog getest worden op een iPhone en de printer.
