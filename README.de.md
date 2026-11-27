# GTM & CMP Helper - Chrome Extension

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Installieren-blue?logo=google-chrome&logoColor=white)](https://chromewebstore.google.com/detail/gtm-helper/kbnbkogeeackdjiibllebnpdccbmepil)
[![Version](https://img.shields.io/badge/version-3.10-blue.svg)](#)

GTM & CMP Helper ist eine Chrome-Extension zum Verwalten von Consent Management Platform (CMP) Daten, Injizieren von Google Tag Manager Containern und zum Debugging während der Entwicklung.

---

## Installation

### Primärer Weg (Empfohlen)
**[Installation über den Chrome Web Store](https://chromewebstore.google.com/detail/gtm-helper/kbnbkogeeackdjiibllebnpdccbmepil)**

### Für Entwickler
So laden Sie die Erweiterung manuell aus diesem Repository:
1. Repository herunterladen oder klonen.
2. Google Chrome öffnen und `chrome://extensions/` aufrufen.
3. **"Entwicklermodus"** aktivieren.
4. Auf **"Entpackte Erweiterung laden"** klicken und den Projektordner auswählen.

---

## Funktionen

### 1. GTM Container Injektion
Fügt GTM-Container-Code in die aktuelle Seite ein.
- **Erweiterte Parameter:** Unterstützung für `gtm_auth` und `gtm_preview` Umgebungs-Token.
- **GA4 Debugging:** Ermöglicht die Nutzung der GA4 DebugView durch Preview-Token ohne den offiziellen Tag Assistant.
- **Positionierung:** Optionen für die Injektion im `<head>` oder am Anfang von `<body>`.

### 2. CMP-Erkennung & Reset
Identifiziert die aktive Consent Management Platform auf einer Website.
- **Spezifischer Reset:** Löscht Cookies und Storage-Einträge der erkannten CMP.
- **Globaler Reset:** Option zum Löschen aller bekannten Consent-Daten (unterstützt über 130 CMPs).

### 3. Google-Tag- & Container-Erkennung
Erkennt automatisch die auf der aktuellen Seite geladenen Google-Tags — immer aktiv, ohne Konfiguration und ohne zusätzliche Berechtigungen.
- **Was:** GTM-Container und gtag.js-Tags (GA4, Google Ads etc.), erkannt über `window.google_tag_manager` und Resource-Timings.
- **Wie:** Ordnet ein, woher der Loader relativ zur Seite kommt — `Standard` (googletagmanager.com), `Same-Origin` (Pfad auf demselben Host, etwa Google Tag Gateway; der Pfad wird genannt), `Same-Site` (Subdomain der Seite, etwa Server-side GTM) oder `Cross-Site` (fremde Domain). Ein `base64`-Tunnel oder `custom path` wird zusätzlich genannt. Verschleierte Loader werden über die URL aufgelöst, die Google selbst zum Container notiert.
- **Destinations:** Container, die direkt an GA4, Google Ads oder Floodlight senden — statt dafür ein eigenes Google-Tag zu laden —, führen diese Ziele eingerückt unter ihrer Container-ID auf. Sie zeigen, wofür der Container konfiguriert ist, nicht ob ein Request gesendet wurde.
- **Wo:** Container-Anzahl im Toolbar-Badge, eine Popup-Sektion „Erkannte Google-Tags & Container" (ID · Herkunft, z. B. `GTM-XXXX · Same-Site (sst.example.com)`) und ein Konsolen-Log pro neuem Fund.

### 4. Komfort in der GTM-Oberfläche
Anzeige- und Bedienhilfen auf `tagmanager.google.com` — ohne zusätzliche Berechtigungen und ohne Zugriff auf Container-Daten.
- **Fixierte Navigation:** Die Bereichsnavigation bleibt beim Scrollen langer Listen sichtbar, statt nach oben wegzuscrollen.
- **Fixierbare Suchleiste:** Ein Schalter in der Titelleiste von Tags, Triggern und Variablen hält Titel, Suche und Schaltflächen beim Scrollen oben (Standard: aus).
- **Sortierung von Parametertabellen:** Suchtabellen, Ereignisparameter und vergleichbare Schlüssel-Wert-Listen lassen sich alphabetisch auf- und absteigend sortieren — nach Eingabe- oder Ausgabespalte, auch in Custom Templates. Der Schalter erscheint nur an Tabellen, die sich verlustfrei sortieren lassen.
- **Integrierte Variablen ausblenden:** Ein Schieberegler blendet die selten benötigte Liste dauerhaft aus, damit die benutzerdefinierten Variablen ohne Scrollen erreichbar sind.
- **Warnung im Sende-Dialog:** Färbt den Senden-Button orange, sobald die gewählte Aktion nur eine Version erstellt statt zu veröffentlichen.
- **Variablen aus Eingabefeldern heraus bearbeiten:** Enthält ein Feld eines Tags oder Triggers eine Referenz wie `{{Meine Variable}}`, erscheint darunter ein Chip pro Variable. Ein Klick öffnet deren Definition direkt darüber — nach dem Schließen steht man wieder im Tag, ohne Bereichswechsel und ohne Umweg über die Auswahlliste. Auch bei kombinierten Referenzen in einem Feld.
- **Suche per Tastenkürzel:** `Alt+S` springt zur Workspace-Suche, setzt den Cursor hinein und markiert einen bereits vorhandenen Begriff — auch wenn das Feld beim Scrollen längst aus dem Bild ist. Steht ein Dialog offen, bleibt die Taste wirkungslos und gehört wieder dem Browser. Das Kürzel ist im Popup frei wählbar.
- **Bereichswechsel per Tastatur:** `Alt+1`, `Alt+2` und `Alt+3` öffnen Tags, Trigger und Variablen, ohne den Weg über die Maus. Jedes der drei Kürzel ist im Popup einzeln wählbar.
- **Container-ID kopieren:** Ein Kopier-Symbol neben der Container-ID im GTM-Kopf legt die reine `GTM-…`-ID in die Zwischenablage.
- **Einstellungen ausgeklappt:** Gruppen, die nur ihre ersten Optionen zeigen und den Rest hinter „Mehr anzeigen“ verstecken — etwa die Tag-Einstellungen im neuen Reiter „Einstellungen“ — klappen von selbst auf. Eine selbst zugeklappte Gruppe bleibt zu. Kommt mit der fixierten Navigation.
- **Einzeln abschaltbar:** Die Karte „GTM-Oberfläche verbessern" im Popup schaltet jede dieser Funktionen für sich ab, dazu alle zusammen. Abgeschaltet heißt weg: Auch die Bedienelemente in der Oberfläche verschwinden, damit sich nichts mit anderen GTM-Extensions doppelt. Voreingestellt ist alles an. Die Karte lässt sich bedienen, während ein Tab mit `tagmanager.google.com` aktiv ist — dort liegen die Einstellungen, und ohne neue Berechtigung ist von außen kein Weg dorthin.

Die Schalter merken sich ihren Zustand; ihre Beschriftungen folgen der Sprache der GTM-Oberfläche.

### 5. Benutzeroberfläche
- **Design:** Standardmäßig im Dark Mode mit manuellem Umschalter für das Light Theme.
- **Sprache:** Verfügbar in Deutsch und Englisch.
- **Architektur:** Erstellt mit CSS Grid unter Einhaltung aktueller Extension-Standards (Manifest V3).

---

## Bedienung

1. **GTM-Injektion:** Container-Code in das Textfeld eingeben, Schalter umlegen und auf **Speichern & neu laden** klicken.
2. **Erweiterte Einstellungen:** Akkordeon öffnen, um umgebungsspezifische Token einzugeben.
3. **Consent-Reset:** Den Link **nur diese zurücksetzen** in der Erkennungs-Box (löscht allein die Daten der erkannten CMP) oder den Button **Consent löschen** im Footer (löscht alle bekannten).

---

## Changelog

> Seit 2019 im Chrome Web Store verfügbar; dieses Changelog beginnt mit dem 3.x-Refactoring.

### 3.10
- **Neu — Container-ID aus der GTM-Oberfläche kopieren:** Die ID des geöffneten Containers steht im GTM-Kopf, lässt sich dort aber nur mühsam markieren — und die Erkennungsliste im Popup zeigt, was auf einer Website geladen ist, nicht den Container, der gerade bearbeitet wird. Ein Kopier-Symbol neben der ID legt sie jetzt mit einem Klick in die Zwischenablage und bestätigt das mit einem kurzen Häkchen. Es übersteht, dass GTM seinen Kopf bei jedem Bereichswechsel neu aufbaut. Abschaltbar in der Karte „GTM-Oberfläche verbessern“.
- **Neu — „Mehr anzeigen“ klappt von selbst auf:** Der neue Reiter „Einstellungen“ (Tag-Einstellungen u. a.) zeigt wie das Google-Tag in GA4 oder Google Ads pro Gruppe nur die ersten Optionen und versteckt den Rest hinter „Mehr anzeigen“. Diese Gruppen klappen jetzt automatisch auf. Eine selbst zugeklappte Gruppe bleibt zu, bis man den Bereich verlässt. Ohne eigenen Schalter: Die Funktion gehört zu „Bereichsnavigation beim Scrollen fixieren“.
- **Änderung — aktueller GTM-Code:** Google hat den GTM-Implementierungscode geändert: Statt des bekannten Inline-Loaders gibt es jetzt zwei Tags, ein `<script async src="…/gtm.js?id=…">` und einen kurzen Inline-Teil mit `gtag('js', new Date())`. Eine im Popup eingegebene reine Container-ID wird jetzt zu genau diesem Snippet ergänzt. In dieser Form eingefügter Code endete bisher in einem Syntaxfehler, weil nur das erste Paar Script-Tags entfernt und der Rest als ein einziges Inline-Script ausgeführt wurde. Jetzt wird jedes Tag einzeln nachgebaut — das externe mit seinem `src`, das Inline-Tag mit seinem Code. Umgebungsparameter (`gtm_auth`, `gtm_preview`) landen auch an der `src`-URL. Alte Snippets und gespeicherte Einstellungen funktionieren unverändert. Keine neuen Berechtigungen.

### 3.9.1
- **Änderung — woher ein Loader kommt:** Die Erkennungsliste nannte bislang jeden Loader außerhalb von googletagmanager.com „first-party (sGTM)“ — auch einen, der von einer ganz anderen Domain kam, wo das schlicht falsch war. Und bei Loadern, deren URL sich nicht zu erkennen gibt (der Custom Loader von Stape verschleiert seinen Parameter inzwischen), blieb nur „First-Party“ ohne Host. Jeder Eintrag nennt jetzt die Herkunft relativ zur Seite, mit dem einen Detail, auf das es ankommt: `Standard (www.googletagmanager.com)`, `Same-Origin (/metrics/)` für einen Pfad auf demselben Host wie beim Google Tag Gateway, `Same-Site (sst.example.com)` für eine Subdomain, `Cross-Site (…)` für eine fremde Domain. Ein base64-Tunnel oder eigener Pfad wird angehängt. Den Host liefert die geladene URL, die Google zu jedem Container notiert — verschleierte Loader sind damit erfasst, ohne sie zu entschlüsseln. Das Konsolen-Log nutzt dieselben Bezeichnungen. Keine neuen Berechtigungen.
- **Fix — kein doppeltes Google-Tag bei getunnelten Hits:** Stape kann GA4-Hits base64-kodiert tunneln. Die daraus gelesene Measurement-ID erschien bislang als eigenes „Google-Tag“ neben dem Container, obwohl sie nur eine seiner Destinations ist. Solche IDs stehen jetzt nur noch dort, wo sie hingehören: eingerückt unter dem Container.
- **Neu — aktuelle Usercentrics-Versionen:** Neuere Usercentrics-Banner legen ihren Consent als `ucData`/`ucString` im localStorage der Seite ab und zusätzlich als `ucData_<ID>` im Speicher eines eingebetteten Frames von `web.cmp.usercentrics.eu`. Solche Seiten wurden bisher weder erkannt noch zurückgesetzt. Beides klappt jetzt, auch der Eintrag im Frame — ohne neue Berechtigungen.
- **Fix — „nur dieses CMP zurücksetzen“ löscht vollständig:** Der Reset für das erkannte CMP kannte nur fest benannte Cookies und Speichereinträge. Bei CMPs mit Site- oder Account-ID im Cookie-Namen ließ er Reste stehen oder löschte gar nichts — bei Real Cookie Banner und Consentmanager.net kam der Banner deshalb nicht zurück. Er nutzt jetzt denselben Weg wie der allgemeine Reset. Concord, iubenda, MyAgilePrivacy, MND Cookie Notice und BigID/illow werden zudem als CMP erkannt und lassen sich einzeln zurücksetzen.

### 3.9
- **Neu — Destinations unter dem Container:** GTM-Container können GA4, Google Ads und Floodlight inzwischen direkt als Destinations ansprechen, ohne eigenes Google-Tag. Ein separates `gtag.js` wird dann nicht mehr geladen — der Container ist das Google-Tag. Das Popup zeigte bislang nur die GTM-ID: richtig, aber nur die halbe Wahrheit. Die im Container konfigurierten Destinations stehen jetzt eingerückt unter seiner ID, jeweils mit Kopieren-Symbol und Typ (GA4, Google Ads, Floodlight). Bekannt sind sie, sobald der Container geladen ist — unabhängig vom Consent und davon, ob schon ein Tag gefeuert hat; der Tooltip sagt das dazu. Dasselbe gilt für klassische Google-Tags: Ein `GT-`-Tag nennt jetzt die Google-Ads-ID, an die es sendet und die bisher nirgends auftauchte. Keine neuen Berechtigungen.

### 3.8
- **Neu — Tags, Trigger und Variablen per Tastenkürzel:** Der Wechsel zwischen den drei Listen ist der häufigste Weg durch die Oberfläche und kostet jedes Mal den Griff zur Maus. `Alt+1`, `Alt+2` und `Alt+3` erledigen ihn von der Tastatur aus. Angeklickt wird dabei der Menüeintrag selbst, damit GTM seinen eigenen Weg geht und die Markierung im Menü mitzieht — ein Sprung über die Adresszeile ließe sie stehen. Die Übersicht bleibt bewusst außen vor. Ist das Menü verdeckt oder steht ein Dialog offen, bleiben die Tasten wirkungslos und gehören wieder dem Browser. Abschaltbar über die Karte „GTM-Oberfläche verbessern"; die Menüeinträge nennen ihr Kürzel im Tooltip.
- **Neu — alle vier Tastenkürzel sind frei wählbar:** Wer `Alt+S` oder `Alt+1` bis `Alt+3` schon anderweitig belegt hat — durch eine andere Extension oder das Betriebssystem —, ändert sie jetzt im Popup: ein Klick in das Feld unter dem jeweiligen Schalter, die gewünschte Kombination drücken, fertig. Jedes Kürzel steht für sich, `Strg+Ü` für Tags und `Alt+Ü` für Variablen sind also möglich. Mindestens `Alt`, `Strg` oder `Cmd` muss dabei sein: Ohne einen dieser Modifier löste das Kürzel schon beim Tippen in ein GTM-Feld aus. Ein Klick auf ↺ stellt die Voreinstellung wieder her. Angezeigt wird die Kombination so, wie die Taste beschriftet ist — auch bei Umlauten und auf macOS, wo `Alt+S` als `ß` ankommt.
- **Neu — erkannte IDs sind kopierbar:** Wer eine gefundene Container- oder Tag-ID weiterverwenden will, musste sie bislang aus der Zeile markieren — zwischen Methode und Host und über einen Zeilenumbruch hinweg. In der Liste „Erkannte Google-Tags & Container" steht jetzt anstelle des Aufzählungszeichens ein Kopieren-Symbol: Ein Klick legt die reine ID in die Zwischenablage, ohne Methode und Host, und das Symbol quittiert das kurz mit einem Häkchen.

### 3.7
- **Neu — Workspace-Suche per `Alt+S`:** Die Suche liegt ganz oben in der Kopfzeile und ist beim Arbeiten in langen Listen längst aus dem Bild gescrollt. `Alt+S` holt sie zurück: Die Seite springt an den Anfang, der Cursor steht im Feld, und ein bereits eingegebener Begriff ist markiert und damit vom nächsten Tastendruck ersetzt. Die Kombination ist in Chrome, Edge und Firefox unbelegt und funktioniert unabhängig vom Tastaturlayout — auch auf macOS, wo `Alt+S` als `ß` ankommt. Steht ein Dialog offen, bleibt die Taste wirkungslos und gehört wieder dem Browser: Der Fokus soll nicht in ein verdecktes Feld springen. Abschaltbar über die Karte „GTM-Oberfläche verbessern"; das Suchfeld selbst nennt das Kürzel in seinem Tooltip.
- **Neu — ausstehende Änderungen fallen in der Übersicht auf:** Seit der Umstellung der GTM-Oberfläche verrät auf der Übersichtsseite nur noch ein Blick auf drei kleine Zähler am rechten Rand, ob im Arbeitsbereich etwas aussteht. Ist mindestens einer davon nicht null, färbt sich jetzt der ganze Kopfbereich „Ausstehende Änderungen" ein — in denselben Farben wie der Hinweis im Sende-Dialog, damit beide Warnungen als dasselbe Signal lesbar sind. Erkannt wird an den Zahlen, nicht an deren Beschriftung: Das gilt damit unabhängig von der Sprache der Oberfläche und ebenso in Server-Containern. Abschaltbar über die Karte „GTM-Oberfläche verbessern".
- **Neu — Sortierung der Listen wird gemerkt:** GTM setzt Tag-, Trigger- und Variablenliste bei jedem Bereichswechsel auf Name aufsteigend zurück. Wer nach „Zuletzt bearbeitet" oder „Typ" sortiert, um etwas zu finden, fängt nach dem nächsten Wechsel von vorn an. Die zuletzt gewählte Sortierung wird jetzt je Liste gespeichert und beim Zurückkehren wiederhergestellt — auch nach einem Neuladen. Wieder zur Standardsortierung kommt man, indem man dorthin sortiert. Da die Spalten intern benannt sind und nicht über ihre Beschriftung erkannt werden, gilt die gemerkte Sortierung auch über Container-Typen hinweg — von Web- zu Server-Container — und unabhängig von der Sprache der Oberfläche.
- **Neu — Suchbegriff der Listen wird gemerkt (standardmäßig aus):** Das Filterfeld der Tag-, Trigger- und Variablenliste wird beim Bereichswechsel geleert. Wer in der Tag-Liste nach etwas filtert, kurz zu einem Trigger springt und zurückkommt, tippt erneut. Der Begriff bleibt jetzt erhalten, solange der Tab offen ist — auch über ein Neuladen hinweg. Ein neuer Tab startet leer, und mit dem Schließen ist der Begriff weg. Ein wiederhergestellter Begriff steht sichtbar im aufgeklappten Feld und ist farblich markiert, damit eine verkürzte Liste nicht wie ein Fehler wirkt; die Markierung verschwindet, sobald man selbst tippt. Weil die Funktion Zeilen ausblendet, ist sie als einzige voreingestellt **aus** und wird in der Karte „GTM-Oberfläche verbessern" eingeschaltet. Damit sie nicht unentdeckt bleibt, steht im Filterfeld ein Hinweis darauf — aber nur, solange niemand den Schalter angefasst hat. Wer die Funktion abschaltet, hat auch den Hinweis los.
- **Neu — jedes eingefügte Bedienelement nennt seine Herkunft:** Pin, Variablen-Schalter, Sortierknöpfe, „+ Neue Zeile unterhalb" und die Variablen-Chips tragen im Tooltip eine zweite Zeile „Eingefügt vom GTM & CMP Helper". Wer mehrere GTM-Erweiterungen installiert hat, sieht damit, woher ein Bedienelement kommt. Vorgelesen wird die Zeile nicht — sie steht nur im Tooltip, nicht in der Beschriftung für Screenreader.
- **Neu — Zeile in Parametertabellen darunter einfügen:** GTM erweitert Parametertabellen nur am Ende. Wo die Reihenfolge zählt — etwa in RegEx-Tabellen, in denen der erste Treffer gewinnt —, musste eine freie Zeile bisher von Hand erzeugt werden: unten anhängen, dann jeden Wert ab der Zielposition einzeln nach unten kopieren. Steht der Cursor jetzt in der ersten Spalte einer Zeile, auf die weitere folgen, erscheint dort „+ Neue Zeile unterhalb" und erledigt das mit einem Klick. Die Zeile, in der gearbeitet wird, bleibt unangetastet; ein Fehlklick kostet einen Klick auf GTMs Entfernen-Symbol. In der letzten Zeile erscheint nichts — dort genügt die native Schaltfläche.
- **Fix:** Die Metadata-Tabellen der Tags hatten nie Sortierschaltflächen. Sie verwenden ein anderes Textfeld als die übrigen Parametertabellen und fielen deshalb aus der Prüfung, die Tabellen mit Auswahllisten fernhält. Beide Funktionen stehen dort jetzt zur Verfügung.
- **Änderung:** Der Schalter „Buttons zum Sortieren von Parametertabellen" heißt jetzt „Erweiterungen für Parametertabellen (sortieren, Zeile einfügen)" und deckt beide Funktionen ab. Wer ihn abgeschaltet hatte, findet ihn unverändert abgeschaltet vor.

### 3.6
- **Neu — Komfortfunktionen im GTM einzeln abschaltbar:** Die Karte „GTM-Oberfläche verbessern" unten im Popup schaltet jede der sechs Funktionen für sich ab, dazu eine für alle zusammen. Abgeschaltet heißt weg: Pin, Variablen-Schalter und Sortierzeilen verschwinden mitsamt Wirkung aus der Oberfläche, damit sich nichts mit anderen GTM-Extensions doppelt. Voreingestellt ist alles an. Bedienbar ist die Karte, während ein Tab mit `tagmanager.google.com` aktiv ist — dort liegen die Einstellungen, und ohne neue Berechtigung führt kein Weg von außen dorthin.
- **Neu — Variablen aus Eingabefeldern heraus bearbeiten:** Steht in einem Feld eines Tags oder Triggers eine Referenz wie `{{Meine Variable}}`, erscheint unter dem Feld ein Chip je Variable; ein Klick öffnet deren Definition direkt über dem Tag, so dass das Schließen dorthin zurückführt statt in die Variablenliste. Kombinierte Referenzen in einem Feld bekommen je einen eigenen Chip. Integrierte Variablen werden nach dem ersten Versuch grau markiert (sie haben keine Konfiguration), Namen ohne Eintrag in der Liste rot. Keine neuen Berechtigungen.
- **Hinweis zur Umsetzung:** Die Zuordnung Name → Variable übernimmt GTMs eigene Auswahlliste, es wird keine Variablenliste vorgehalten. Umbenennen, Anlegen und Löschen wirken deshalb sofort, und es entsteht keine Dauerlast — die Chips erscheinen nur im gerade fokussierten Feld.
- **Fix:** Der Hilfe-Link im Popup zeigt direkt auf die aktuelle Adresse statt auf die weitergeleitete alte.
- **Fix:** Die Beschriftungen in der GTM-Oberfläche folgen wieder deren Sprache. Bisher richteten sie sich immer nach der Browsersprache, was nur auffiel, wenn beide auseinanderliefen (etwa mit `?hl=en`).
- **Änderung:** Fixierte Titelleisten haben eine untere Abschlusslinie, damit der durchscrollende Inhalt nicht unvermittelt darunter verschwindet.
- **Änderung — Infoseite statt Hinweisfenster:** Das „i" in der Kopfzeile öffnet keinen zentrierten Kasten mit zwei Sätzen mehr, sondern eine Seite über den ganzen Inhaltsbereich, mit Zurück-Schalter oben und unten (Escape schließt ebenfalls). Der Text beschreibt jetzt alle Funktionsbereiche samt Speicherort und benötigten Berechtigungen — und nennt die richtige Zahl unterstützter CMPs.
- **Änderung — Schalter statt Kästchen:** Die Optionen im Popup sind Schieberegler im Stil derer in der GTM-Oberfläche. Ein Doppelklick auf die Beschriftung schaltet jetzt zweimal, statt den Text zu markieren.
- **Änderung — Consent-Löschung klarer getrennt:** Der Link an der erkannten CMP heißt „nur diese zurücksetzen"; die beiden Bestätigungsdialoge nennen getrennt, was genau gelöscht wird. Der Rundumschlag über alle bekannten CMPs ist bei geteilten CMP- und Plattform-Einträgen oft die einzige Lösung — das steht jetzt dort. Neue Symbole in der Fußzeile: Keks statt Mülleimer, Kreispfeil statt Diskette.
- **Fix:** Auf Seiten, in die keine Extension schreiben darf (`chrome://`, Web Store), schrieb das Popup Fehler in die Konsole, statt die dort sinnlosen Abfragen zu überspringen.

### 3.5
- **Neu — Komfort in der GTM-Oberfläche:** dauerhaft sichtbare Bereichsnavigation, auf Wunsch fixierte Titel- und Suchleiste in Tag-, Trigger- und Variablenlisten, alphabetische Sortierung von Parametertabellen (Suchtabellen, Ereignisparameter, Custom Templates) und ein Schalter zum Ausblenden der integrierten Variablen. Keine neuen Berechtigungen.
- **Hinweis zur Sortierung:** Sie erscheint nur an Tabellen, deren Zellen ausschließlich Textfelder enthalten. Enthält eine Spalte etwas anderes — etwa eine Auswahlliste —, bleibt der Schalter aus: Ein solcher Wert würde beim Umsortieren nicht mitwandern und aus seiner Zeile gerissen. Geschrieben wird ohnehin nur in die Eingabefelder; übernommen wird erst, wenn im GTM gespeichert wird.

### 3.4
- **Neu — CMP-Abdeckung deutlich ausgebaut:** Der Reset kennt jetzt ca. 130 CMPs (vorher 70+), darunter CookieAdmin, DSGVO-Pixelmate, Ezoic, clickskeks, Pressidium, Sellwerk, KookieTool, Cookie Cracker, LWD Cookie Master, mehrere TYPO3-Consent-Tools und viele weitere. ♥️ **h/t:** Die Quelle war eine freundlicherweise von Joachim Nickel bereitgestellte Liste von CMPs aus seinem Tool [exatics](https://www.exatics.de/). 

### 3.3
- **Neu — Warnung im GTM-Sende-Dialog:** Auf `tagmanager.google.com` färbt ein reiner CSS-Hinweis den Senden-Button orange und hinterlegt die gewählte Option „Version erstellen", sobald die Aktion nur eine Version erstellt statt zu veröffentlichen — so ist sofort erkennbar, wenn Änderungen nicht live gehen (z. B. bei Freigeben-, aber nicht Veröffentlichen-Recht), wo der Button in beiden Fällen nur „Senden" heißt. Keine neuen Berechtigungen.
- **Änderung:** Die Popup-Sektion „Erkannte Google-Tags & Container" nutzt jetzt Blau (passend zur Zahl auf der Toolbar-Badge) statt Warn-Orange, wirkt damit als Information statt Warnung und hebt sich vom orangen Checkup-Hinweis ab.

### 3.2
- **Fix:** Der vollständige CMP-Reset („alles löschen") bricht nicht mehr ab, bevor die Cookies entfernt sind. `window.close()` wurde synchron aufgerufen, während die asynchrone Löschkette noch lief, und zerstörte den Popup-Kontext, bevor die Cookies gelöscht wurden (timing-abhängige Race Condition). Das Popup schließt jetzt erst nach Abschluss der Kette, und der Reset funktioniert zuverlässig unabhängig von der erkannten CMP.

### 3.1
- **Neu — Google-Tag- & Container-Erkennung:** immer aktive Erkennung geladener GTM-Container und gtag.js-Tags mit Klassifikation des Ladewegs (standard, first-party/sGTM, custom-path, base64), angezeigt über Toolbar-Badge, Popup-Sektion und Konsolen-Log. Keine neuen Berechtigungen.
- **Fix:** Der Badge-Text folgt jetzt der eingestellten UI-Sprache.

### 3.0
- Refactoring & Umbenennung zu „GTM & CMP Helper": überarbeitete Oberfläche, GTM-Container-Injektion (mit `gtm_auth`/`gtm_preview`-Token), CMP-Erkennung & Reset für über 60 CMPs, Dark-/Light-Theme, deutsche/englische UI.

---

## Links

- **Dokumentation:** [Extension Homepage](https://www.markus-baersch.de/gtm-cmp-helper-extension.html)
- **Checkup-Tool:** Integrierter Shortcut zum [Analytrix GTM Checkup](https://www.analytrix.de/gtm-checkup-helper.html).
