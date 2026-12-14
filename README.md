# Photobooth

Een mobiele photobooth voor de camera, opgeslagen foto's en zelfgemaakte feestframes. Standaard blijft het originele Chris 50-feestframe actief.

## Foto maken

1. Open de app via HTTPS en tik op **Camera openen**. Sta cameratoegang toe.
2. Je ziet het actieve frame over het livebeeld. Zet iedereen binnen het fotovlak en tik op **Maak foto**. De JPG gebruikt dezelfde gecentreerde uitsnede (1080 × 1440 pixels; 54 × 72 mm afdrukgebied (SilverGear 5242)).
3. Tik op **Print**. Kies HeyPhoto in het systeemdeelmenu als de app daar beschikbaar is. Anders bewaar je de JPG en open je hem in HeyPhoto. Er is geen bevestigde directe HeyPhoto-deeplink. **Bewaar** en **Deel** zijn aparte acties.

Kies je een bestaande foto, dan kun je die slepen of met twee vingers inzoomen (100–300%). Dubbelklikken werkt ook op de computer. Met het fotokader in focus verplaats je de foto met pijltjestoetsen en zoom je met **+** en **−**. **Terug naar midden** of **Home** herstelt de oorspronkelijke uitsnede. De JPG gebruikt de gekozen plaatsing.

Als live cameratoegang niet lukt, blijft de camera-app beschikbaar. Daarin zie je het kader pas na de opname. Foto’s blijven in je browser; de app uploadt niets en vraagt geen microfoontoegang of account.

## Maak eigen frame

- Een nieuw ontwerp begint met **Blanco**: wit met een transparant fotovierkant, zonder sierrand, tekst of stickers. Het standaard Chris 50-frame staat los van de editor. Greenberry en Goed Gebekt zijn uitsluitend stickercategorieën. Een opgeslagen ontwerp open je met **Bewerk huidig frame**; wisselen van kader wist het andere ontwerp niet. Met **Maak nieuw frame** begin je weer leeg. Een eerder blanco ontwerp met lagen blijft bewaard onder **Frame → Eerdere blanco ontwerpen**. Terugzetten bewaart het huidige werk op dezelfde plek.
- Open **Stickers** voor Chris 50, Greenberry, Doodles, Zilver & wit en Goud & zwart. Veeg zo nodig zijwaarts door de categorieën. In een lange lijst scroll je alleen door de stickers; de preview en categorieën blijven op hun plek. In Goud & zwart staat de champagneset boven de eerdere goud-zwarte stickers, inclusief de aangeleverde banner, discobal en ballonnen. In **Tekst** kies je lettertype, kleur en grootte. Onder **Lagen** selecteer of verwijder je geplaatste onderdelen. De compacte gereedschapslade laat de preview in beeld.
- Sleep een laag in het fotokader. Knijp en draai met twee vingers om tegelijk te schalen en te roteren. Als het kader toetsenbordfocus heeft: pijltjes verplaatsen, **+** en **−** schalen, **Q** en **E** draaien de geselecteerde laag.
- Tekst kan meerdere regels hebben: druk op Enter voor een volgende regel in dezelfde laag. Via **+ Tekst toevoegen** maak je nog een losse laag. Tik op **Plaats tekst** om terug te gaan naar het grote fotokader. Na het kiezen van een sticker sluit de lade meteen.
- Kies **Bewaar** voor een transparante PNG zonder foto, of een bewerkbaar `.photobooth.json`-bestand. Met **Open bewaard ontwerp** zet je je ontwerp over naar een andere browser of telefoon. Bewerkbare bestanden gebruiken Blanco; oudere themabestanden kunnen als blanco ontwerp worden geïmporteerd (zonder het oude basiskader); een eigen geïmporteerde PNG kun je opnieuw als (samengestelde) PNG bewaren.
- **Ongedaan** draait tot 30 bewerkingen van dit frame terug zolang de editor open is. Eén sleep- of knijpbeweging is één stap. Wisselen of openen van een ander ontwerp telt niet mee.
- Tik op **Klaar** om lokaal te bewaren en terug te gaan naar de camera. Dezelfde beeldlagen zijn zichtbaar in de preview en worden meegenomen in de JPG.
- Eigen wijzigingen blijven op dit apparaat staan; foto's en geïmporteerde PNG's worden niet bewaard bij opnieuw laden. Via **Eigen PNG gebruiken** kun je een eigen overlay openen. Met **Herstel Chris 50-frame** keer je terug naar het standaardkader.

## Assets en uitrol

- De standaard Chris 50-overlay staat in `frame.png` met `frame.svg` als terugval. Het standaardframe is het PNG-bestand dat de eigenaar op main heeft geüpload (638 × 969). Het wordt proportioneel gecentreerd op het 1080 × 1440 canvas met witte zijmarges; bij een 3:4 bronbestand zijn geen marges nodig. Preview en PNG/JPG-export gebruiken dezelfde afmetingen, zonder extra printpadding. De camera meet de werkelijke transparante opening van het standaardkader en eigen PNG's. De losse stickers staan onder `assets/`. Goed Gebekt- en Greenberry-stickers blijven afzonderlijk beschikbaar. Er zijn geen selecteerbare complete themaframes. Satisfy is lokaal beschikbaar.
- Bungee Shade, Shrikhand, Limelight, Playball, Source Serif 4, Inter, Ultra, Kaushan Script, Monoton, Bodoni Moda, Cormorant Garamond en Lavishly Yours zijn lokale WOFF2-lettertypen van Google Fonts. Hun oorspronkelijke licenties staan in `assets/fonts/`: Apache 2.0 voor Ultra, SIL Open Font License 1.1 voor de overige lettertypen. Bij het openen van de app zijn geen externe lettertypeverzoeken nodig.
- Een statische website zonder buildstap. Importeer de repository in Vercel als **Other** (output directory `.`). HTTPS is nodig voor live cameratoegang.
- Cameragedrag en de fysieke uitsnede van HeyPhoto moeten nog op een echte iPhone en printer worden gecontroleerd.

De categorie Goed Gebekt bevat ook de gouden plaat en lege metallic spreekballonnen (geen aparte Party Glam-tab), de oorspronkelijke geometrie van de bollengordijn- en slingerschetsen als losse SVG's, en nieuwe muzieknootdoodles. Het originele losse logo en concertbloemen zijn nog niet beschikbaar; er wordt geen vervangend logo getekend.

De bestaande opslagcode voor eigen ontwerpen blijft behouden; bestaande laagcoördinaten worden niet gewist of automatisch herschaald.

Blanco ontwerpen gebruiken een voorlopige veilige marge van 3 mm rondom (60 px bij 20 px/mm), gebaseerd op de kalibratie en crop-preview. De editor toont een niet-afdrukbare stippellijn; lagen buiten het veilige gebied worden afgesneden, niet automatisch geschaald. Het originele Chris-frame blijft onaangetast. De nieuwe 1080 × 1440 upload was bij deze commit nog niet zichtbaar op main of de PR-branch.
