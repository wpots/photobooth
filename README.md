# Photobooth

Een mobiele photobooth voor de camera, opgeslagen foto's en zelfgemaakte feestframes. Standaard blijft het originele Chris 50-feestframe actief.

## Foto maken

1. Open de app via HTTPS en tik op **Camera openen**. Sta cameratoegang toe.
2. Je ziet het actieve frame over het livebeeld. Zet iedereen binnen het fotovlak en tik op **Maak foto**. De JPG gebruikt dezelfde gecentreerde uitsnede (1040 × 1440 pixels; 52 × 72 mm afdrukgebied (SilverGear 5242)).
3. Deel of download het resultaat. Printen kan daarna via HeyPhoto.

Kies je een bestaande foto, dan kun je die slepen of met twee vingers inzoomen (100–300%). Dubbelklikken werkt ook op de computer. Met het fotokader in focus verplaats je de foto met pijltjestoetsen en zoom je met **+** en **−**. **Terug naar midden** of **Home** herstelt de oorspronkelijke uitsnede. De JPG gebruikt de gekozen plaatsing.

Als live cameratoegang niet lukt, blijft de camera-app beschikbaar. Daarin zie je het kader pas na de opname. Foto’s blijven in je browser; de app uploadt niets en vraagt geen microfoontoegang of account.

## Maak eigen frame

- Een nieuw ontwerp begint met **Blanco**: wit met een transparant fotovierkant, zonder sierrand, tekst of stickers. Kies onder **Frame** eventueel **Chris 50**, **Greenberry** of **Goed Gebekt** (Lustrum). Een opgeslagen ontwerp open je met **Bewerk huidig frame**; wisselen van kader wist het andere ontwerp niet. Met **Maak nieuw frame** begin je weer leeg. Een eerder blanco ontwerp met lagen blijft bewaard onder **Frame → Eerdere blanco ontwerpen**. Terugzetten bewaart het huidige werk op dezelfde plek.
- Open **Stickers** voor Chris 50, Greenberry, Doodles, Zilver & wit en Goud & zwart. Veeg zo nodig zijwaarts door de categorieën. In een lange lijst scroll je alleen door de stickers; de preview en categorieën blijven op hun plek. In Goud & zwart staat de champagneset boven de eerdere goud-zwarte stickers, inclusief de aangeleverde banner, discobal en ballonnen. In **Tekst** kies je lettertype, kleur en grootte. Onder **Lagen** selecteer of verwijder je geplaatste onderdelen. De compacte gereedschapslade laat de preview in beeld.
- Sleep een laag in het fotokader. Knijp en draai met twee vingers om tegelijk te schalen en te roteren. Als het kader toetsenbordfocus heeft: pijltjes verplaatsen, **+** en **−** schalen, **Q** en **E** draaien de geselecteerde laag.
- Tekst kan meerdere regels hebben: druk op Enter voor een volgende regel in dezelfde laag. Via **+ Tekst toevoegen** maak je nog een losse laag. Tik op **Plaats tekst** om terug te gaan naar het grote fotokader. Na het kiezen van een sticker sluit de lade meteen.
- Kies **Bewaar** voor een transparante PNG zonder foto, of een bewerkbaar `.photobooth.json`-bestand. Met **Open bewaard ontwerp** zet je je ontwerp over naar een andere browser of telefoon. Bewerkbare bestanden zijn voor Blanco, Chris 50, Greenberry en Goed Gebekt; een eigen geïmporteerde PNG kun je opnieuw als (samengestelde) PNG bewaren.
- **Ongedaan** draait tot 30 bewerkingen van dit frame terug zolang de editor open is. Eén sleep- of knijpbeweging is één stap. Wisselen of openen van een ander ontwerp telt niet mee.
- Tik op **Klaar** om lokaal te bewaren en terug te gaan naar de camera. Dezelfde beeldlagen zijn zichtbaar in de preview en worden meegenomen in de JPG.
- Eigen wijzigingen blijven op dit apparaat staan; foto's en geïmporteerde PNG's worden niet bewaard bij opnieuw laden. Via **Ander feestframe gebruiken** kun je een eigen overlay openen of het originele Chris 50-frame herstellen.

## Assets en uitrol

- De standaard Chris 50-overlay staat in `frame.png` (1040 × 1440) met `frame.svg` als terugval. Het lustrumkader staat in `assets/goedgebekt/lustrum-frame.png` (1040 × 1440). De losse themaframes en stickers staan onder `assets/`, inclusief een manifest met de uitsparingen en stickerpaden. Het Goed Gebekt-kader verschijnt uitsluitend wanneer de originele lustrum-PNG beschikbaar is; geen nagemaakt logo of fallback. De afgekeurde bollengordijnen en confetti zijn uit de stickerkiezer gehaald. De eerder toegevoegde boeketten, equalizers, lege spreekballonnen en gouden plaat blijven ongewijzigd beschikbaar als voorlopige SVG-assets, in afwachting van visuele verificatie. Satisfy is lokaal beschikbaar. De camera meet de werkelijke transparante opening van het standaardkader, het lustrumkader en eigen PNG's.
- Bungee Shade, Shrikhand, Limelight, Playball, Source Serif 4, Inter, Ultra, Kaushan Script, Monoton, Bodoni Moda, Cormorant Garamond en Lavishly Yours zijn lokale WOFF2-lettertypen van Google Fonts. Hun oorspronkelijke licenties staan in `assets/fonts/`: Apache 2.0 voor Ultra, SIL Open Font License 1.1 voor de overige lettertypen. Bij het openen van de app zijn geen externe lettertypeverzoeken nodig.
- Een statische website zonder buildstap. Importeer de repository in Vercel als **Other** (output directory `.`). HTTPS is nodig voor live cameratoegang.
- Cameragedrag en de fysieke uitsnede van HeyPhoto moeten nog op een echte iPhone en printer worden gecontroleerd.
