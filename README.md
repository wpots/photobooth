# Chris 50 Photobooth

Mobiele photobooth voor **Chris 50 — Dat was me toch een feestje!**

## Feestframe

De standaard overlay is `frame.png` (**638 × 969 pixels**, transparant fotovlak), gebaseerd op het definitieve feestframe van de gebruiker. De app probeert dit bestand eerst te laden en valt alleen terug op het oude `frame.svg` zolang de nieuwe PNG ontbreekt.

De losse decoraties voor een toekomstige frame-editor horen in de repository-hoofdmap:

- `vlaggetjes.png`
- `sterretjes.png`
- `bierpul.png`
- `discobal.png`

## Gebruik

1. Open de app via HTTPS op je telefoon en tik op **Camera openen**. Sta cameratoegang toe.
2. Je ziet het gekozen feestframe meteen over het live beeld. Zet iedereen binnen het fotovlak en tik op **Maak foto**. De opgeslagen foto gebruikt dezelfde gecentreerde uitsnede (638 × 969 pixels).
3. Deel of download het resultaat, en print vervolgens via HeyPhoto.

Je kunt ook een bestaande foto kiezen. Sleep die in het kader en zoom met twee vingers (100–300%). Op de computer kun je ook dubbelklikken om te zoomen. Met het fotokader in focus verplaats je de foto met de pijltjestoetsen en zoom je met **+** en **−**. **Terug naar midden** of **Home** herstelt de oorspronkelijke uitsnede. De JPG gebruikt de gekozen plaatsing. Als live cameratoegang niet lukt, blijft de camera-app beschikbaar, maar daarin zie je het kader pas na de opname. Foto’s blijven in je browser; er is geen upload of account nodig. De app vraagt geen microfoontoegang.

## Deployment

Een statische website zonder buildstap. Importeer de repository in Vercel als **Other** (output directory `.`). Een beveiligde HTTPS-pagina is nodig voor live cameratoegang.

## Beperkingen

- Camera-, afdruk- en HeyPhoto-gedrag moeten op een echte iPhone en printer worden getest.
- Live camera-opnames gebruiken een gecentreerde uitsnede; galerijfoto’s zijn verstelbaar.
- Direct printen vanuit de browser naar HeyPhoto is niet geïmplementeerd.
