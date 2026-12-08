# Chris 50 Photobooth

Mobiele photobooth voor **Chris 50 — Dat was me toch een feestje!**

## Feestframe

De standaard overlay is `frame.png` (**638 × 969 pixels**, transparant fotovlak), gebaseerd op het definitieve feestframe van de gebruiker. De app probeert dit bestand eerst te laden en valt alleen terug op het oude `frame.svg` zolang de nieuwe PNG ontbreekt.

De losse decoraties voor een toekomstige frame-editor horen in `assets/`:

- `vlaggetjes.png`
- `sterretjes.png`
- `bierpul.png`
- `discobal.png`

**Belangrijk:** de nieuwe binaire PNG-bestanden worden samen met het complete repo-klare bestandspakket aangeleverd. De GitHub-connector kan deze bijlagen niet rechtstreeks uploaden; daarom bevat deze PR alleen de codewijziging. De app blijft terugvallen op `frame.svg` totdat `frame.png` aanwezig is.

## Gebruik

1. Open de app op je telefoon en maak of kies een foto.
2. De foto wordt centraal bijgesneden naar 638 × 969 pixels, passend bij 54 × 82 mm.
3. Het transparante feestframe wordt over de foto geplaatst.
4. Deel of download het resultaat, en print vervolgens via HeyPhoto.

Foto's blijven in de browser; er is geen serverupload of account nodig.

## Deployment

Een statische website zonder buildstap. Importeer de repository in Vercel als **Other** (output directory `.`). HTTPS is aanbevolen voor cameratoegang.

## Beperkingen

- Camera-, afdruk- en HeyPhoto-gedrag moeten op een echte iPhone en printer worden getest.
- De foto-uitsnede wordt momenteel automatisch gecentreerd.
- Direct printen vanuit de browser naar HeyPhoto is niet geïmplementeerd.
