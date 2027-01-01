import type { TopicCopy } from './types';

export const de: TopicCopy = {
  contents: 'Auf dieser Seite',
  more: 'Weiterlesen',
  home: {
    documentTitle: 'Kostenloses Schreibprogramm für Romane, offline',
    description: 'garret ist ein kostenloses, quelloffenes Schreibprogramm für Romane. Manuskript, Figuren, Recherche und Überarbeitung an einem Ort, offline und ohne Konto.',
    kinds: {
      title: 'Beginne mit dem Buch, das du im Kopf hast.',
      intro: 'Beim Anlegen eines Buchs wählst du einen Projekttyp. Er sorgt für einen passenden Anfang; geschrieben wird überall gleich.',
      items: [
        { title: 'Roman', description: 'Teile, Kapitel und Szenen, daneben Figurenverzeichnis, Story-Bibel und Zeitleisten.' },
        { title: 'Kurze Prosa', description: 'Eine Szene zum Anfangen. Kapitel kommen nur dazu, wenn die Geschichte sie braucht.' },
        { title: 'Sachbuch', description: 'Mit eigener Buchgestaltung und Referenznotizen, wo ein Roman seine Bibel hat.' },
        { title: 'Geschichtensammlung', description: 'Mehrere Geschichten in einem Buch, jede mit eigenem Titel, eigener Wortzahl und auf Wunsch eigenem Autorennamen.' },
      ],
    },
    deeper: { title: 'Von der Idee bis zum Export.', intro: 'Drei genauere Blicke auf Arbeitsschritte, die sonst oft in getrennten Programmen landen.' },
    questions: { title: 'Gut zu wissen, bevor du anfängst.', all: 'Alle Fragen und Antworten lesen', ids: ['free', 'ai', 'existing-draft', 'sync', 'ready'] },
    allFeatures: 'Alle Funktionen ansehen',
  },
  topics: {
    features: {
      label: 'Funktionen',
      documentTitle: 'Funktionen: Editor, Story-Bibel, Überarbeitung, EPUB',
      description: 'Alles, was garret kann: Szeneneditor, Story-Bibel, Zeitleisten, Recherche, Lektorat mit Word, Szenenverlauf, Buchgestaltung, EPUB und PDF. Alles kostenlos.',
      title: 'Alles, was im Studio steckt.',
      intro: 'garret begleitet ein Manuskript von der ersten Szene bis zu der Datei, die du verschickst. Eine Bezahlversion gibt es nicht, also gilt diese Liste für alle. Sie beschreibt die Desktop-App; die Android-App kann weniger.',
      teaser: 'Die ganze Liste, von der ersten Szene bis zur fertigen Datei.',
      sections: [
        {
          id: 'writing', title: 'Schreiben',
          text: ['Das Manuskript besteht aus Szenen. Fasse sie zu Kapiteln und Teilen zusammen oder lass sie lose liegen, bis die Form klar ist. garret speichert, während du arbeitest.'],
          points: [
            { title: 'Fokusmodus', description: 'Die übrigen Werkzeuge verblassen beim Tippen und kommen zurück, wenn du die Maus bewegst oder Escape drückst. Auf Wunsch tritt auch jeder Absatz zurück, an dem du gerade nicht schreibst.' },
            { title: 'Schreibmaschinenmodus', description: 'Die Zeile, an der du schreibst, bleibt ungefähr in der Mitte der Seite.' },
            { title: 'Ein ganzes Kapitel am Stück', description: 'Bearbeite die Szenen eines Kapitels in einer fortlaufenden Ansicht oder lies das ganze Manuskript der Reihe nach, ohne es zu verändern.' },
            { title: 'Eine zweite Seite daneben', description: 'Öffne eine Szene, eine Buchseite oder eine Notiz aus der Bibel als Referenz neben der Szene, an der du schreibst.' },
            { title: 'Suchen und ersetzen', description: 'Durchsuche Manuskript und Bibel. Ersetzt du etwas im ganzen Buch, entsteht vorher ein Schnappschuss, zu dem du zurückkannst.' },
            { title: 'Endnoten, Abbildungen und Szenenwechsel', description: 'Füge nummerierte Anmerkungen und PNG- oder JPEG-Bilder mit Bildunterschrift ein oder markiere einen Wechsel innerhalb einer Szene.' },
            { title: 'Eine Seite nach deinem Geschmack', description: 'Hell oder dunkel, drei Farbpaletten, Schrift mit oder ohne Serifen oder in fester Breite, dazu Größe und Zeilenbreite, die dir liegen.' },
          ],
          shot: { src: '/images/editor-light.png', alt: 'Der Editor von garret mit einer Szene aus Alice im Wunderland und der Kapitelliste daneben', caption: 'Der Editor mit englischer Oberfläche, links Kapitel und Szenen.' },
        },
        {
          id: 'planning', title: 'Planung und Recherche',
          text: ['Deine Planung liegt neben dem Text, zu dem sie gehört. Nutze so viel davon, wie du magst; du kannst ein ganzes Buch schreiben, ohne etwas davon zu öffnen.'],
          points: [
            { title: 'Figurenverzeichnis', description: 'Figuren, Orte und Objekte mit weiteren Namen, Bild, Zusammenfassung und allen Einzelheiten, die du festhalten willst.' },
            { title: 'Story-Bibel', description: 'Dokumente und Ordner für deine Welt, ihre Regeln und die Hintergründe.' },
            { title: 'Zeitleisten', description: 'Ereignisse auf Spuren, verknüpft mit Szenen und Figuren, auf Wunsch mit eigenem Kalender.' },
            { title: 'Übersicht und Karten', description: 'Sieh das ganze Buch als Tabelle oder als Karten, mit Inhaltsangaben und Wortzahlen, und ordne es um.' },
            { title: 'Recherche', description: 'Bewahre Kopien deiner Quellen im Buch auf und verknüpfe sie mit der Textstelle, die sie belegen.' },
            { title: 'Reihen und Universen', description: 'Ordne Bücher in deiner Bibliothek. Jedes Buch behält sein eigenes Figurenverzeichnis und seine eigene Bibel.' },
          ],
          link: { page: 'plan', label: 'Einen Roman mit garret planen' },
        },
        {
          id: 'revision', title: 'Überarbeitung',
          text: ['Eine zweite Fassung braucht ein Gedächtnis. garret bewahrt frühere Fassungen jeder Szene auf und hilft dir, die nächsten Schritte zu planen.'],
          points: [
            { title: 'Szenenverlauf', description: 'Vergleiche eine frühere Fassung Wort für Wort mit dem aktuellen Text und stelle sie wieder her, wenn sie besser war.' },
            { title: 'Schnappschüsse', description: 'Gib einem Moment vor einer großen Änderung einen Namen und kehre später mit dem ganzen Manuskript dorthin zurück.' },
            { title: 'Notizen am Text', description: 'Hänge eine Notiz an eine Textstelle und erledige sie, wenn die Frage geklärt ist.' },
            { title: 'Durchgänge und Aufgaben', description: 'Schreib auf, woran du noch arbeiten musst, und fasse es zu Durchgängen zusammen, etwa Dialog oder Kontinuität.' },
            { title: 'Bearbeitungsstand', description: 'Markiere Szenen, Kapitel oder Teile als Skizze, Entwurf, in Überarbeitung oder fertig.' },
            { title: 'Prüfung in Word', description: 'Schicke deinem Lektorat eine Szene als Word-Datei mit eingeschalteter Änderungsverfolgung und entscheide danach in garret über jede Änderung.' },
          ],
          shot: { src: '/images/revision.png', alt: 'Der Bearbeitungsstand einer Szene in garret mit vier Stufen, darunter der Überarbeitungsplan mit Durchgängen und Aufgaben', caption: 'Wie weit eine Szene ist und was noch zu tun bleibt.' },
          link: { page: 'editor', label: 'Mit dem Lektorat in Word arbeiten' },
        },
        {
          id: 'reports', title: 'Zahlen und Berichte',
          text: ['All das berechnet dein eigener Computer aus deinem gespeicherten Text. Nichts davon wird verschickt.'],
          points: [
            { title: 'Statistik', description: 'Wörter, Sätze und Absätze für Szene, Kapitel, Teil oder Buch, dazu die längste und die kürzeste Szene. Du kannst alles als CSV oder JSON sichern.' },
            { title: 'Tagesziel', description: 'Lege eine Wortzahl fest, die zu dir passt. Es zählen nur getippte Wörter, keine eingefügten.' },
            { title: 'Schreibberichte', description: 'Finde wiederholte Wörter und Wortfolgen, ungepaarte Anführungszeichen und Begriffe von deiner eigenen Beobachtungsliste.' },
            { title: 'Konsistenzprüfungen', description: 'Sieh Einträge, die sich einen Alias teilen, Einträge ohne markierten Auftritt und Rechercheoriginale, die fehlen.' },
            { title: 'Schreibsitzungen', description: 'Ausgeschaltet, bis du die Aufzeichnung startest. Danach siehst du Minuten, Wörter und auf Wunsch Serien und eine Prognose.' },
          ],
          shot: { src: '/images/statistics.png', alt: 'Die Statistik in garret mit Wörtern, Sätzen und Absätzen für Szene, Kapitel, Teil und Manuskript', caption: 'Statistik für die geöffnete Szene und das ganze Buch.' },
        },
        {
          id: 'publishing', title: 'Veröffentlichen',
          text: ['Richte das Buch einmal ein und exportiere es in dem Format, das als Nächstes gebraucht wird.'],
          points: [
            { title: 'Formate', description: 'EPUB, Word und Markdown auf jedem Desktop-System, PDF-Korrekturabzüge unter Linux und Windows.' },
            { title: 'Buchgestaltung', description: 'Seitengröße, Ränder, Grundschrift, Kapitelschmuck, Initialen und die Höhe, auf der ein Kapitel beginnt.' },
            { title: 'Vor- und Nachspann', description: 'Widmung, Vorwort, Danksagung, Nachwort und Literaturverzeichnis.' },
            { title: 'Pseudonyme', description: 'Lege mehrere an, mit Biografie, Verlag und Rechtevermerk, und wähle für jedes Buch eines aus.' },
          ],
          link: { page: 'publish', label: 'Vom Manuskript zu EPUB und PDF' },
        },
        {
          id: 'ownership', title: 'Eigene Daten und Wiederherstellung',
          text: ['Jedes Buch ist eine Datei auf deinem Datenträger; Bilder und Recherche liegen in Ordnern daneben. garret bietet dir mehrere Wege zurück zu deiner Arbeit.'],
          points: [
            { title: 'Verschlüsselte Archive', description: 'Eine Datei mit dem vollständigen Buch. Du erstellst sie selbst und prüfst sie mit deinem Wiederherstellungsschlüssel.' },
            { title: 'Wiederherstellungspunkte', description: 'Eine lokale Kopie, zu der du zurückkehren kannst. Sie hilft nicht, wenn du den Computer verlierst.' },
            { title: 'Lesbarer Ordner', description: 'Dein Text als gewöhnliche Markdown-Dateien, die auch andere Programme öffnen. Änderungen darin kannst du vergleichen und ins Buch übernehmen. Dieser Ordner ist nicht verschlüsselt.' },
            { title: 'Rettungswerkzeuge', description: 'Sie holen aus einem beschädigten Buch heraus, was sich retten lässt, und melden, was verloren ging.' },
            { title: 'PIN-Sperre', description: 'Verbirgt die App unter Linux und Windows, wenn du weggehst. Deine Dateien verschlüsselt sie nicht.' },
          ],
          link: { page: 'guide', hash: 'backup', label: 'Eine Sicherungskopie anlegen' },
        },
        {
          id: 'phone', title: 'Auf dem Handy',
          text: ['Die Android-App hat eine Bibliothek und einen Szeneneditor, damit du auch unterwegs schreiben kannst. Bücher wandern als verschlüsselte Archive zwischen Desktop und Handy; du exportierst und importierst sie selbst. Eine automatische Synchronisierung gibt es nicht. Wenn du die App deinstallierst oder ihre Daten löschst, sind die Bücher darin weg. Bewahre deshalb ein Archiv an einem anderen Ort auf.'],
          link: { page: 'guide', hash: 'android', label: 'Zu den Android-Schritten' },
        },
      ],
    },
    plan: {
      label: 'Roman planen',
      documentTitle: 'Roman planen: Story-Bibel, Figuren und Zeitleiste',
      description: 'Plane deinen Roman direkt neben dem Manuskript: Figurenprofile, Story-Bibel, Inhaltsangaben, Recherche und Zeitleisten mit eigenem Kalender. Kostenlos, offline.',
      title: 'Planen, wo du schreibst.',
      intro: 'Notizen zu einem Roman verteilen sich gern: eine Tabelle für die Daten, ein Ordner mit Figurenbögen, ein Dokument, das seit März niemand mehr geöffnet hat. In garret liegen sie im Buch, einen Klick von der Szene entfernt, um die es geht.',
      teaser: 'Figuren, Story-Bibel, Zeitleisten und Recherche, direkt neben den Szenen, um die es geht.',
      sections: [
        {
          id: 'start', title: 'Du musst nicht zuerst planen',
          text: [
            'Ein neuer Roman beginnt mit einem Manuskript, nicht mit einem Fragebogen. Wenn du die Geschichte beim Schreiben findest, dann schreib los und leg einen Figureneintrag an dem Tag an, an dem dir eine Augenfarbe entfallen ist.',
            'Wenn du lieber vorher gliederst, lege zuerst Teile, Kapitel und Szenen an und gib jeder eine Inhaltsangabe. Beide Wege führen an denselben Ort.',
          ],
        },
        {
          id: 'cast', title: 'Behalte im Blick, wer wer ist',
          text: [
            'Im Figurenverzeichnis stehen Figuren, Orte und Objekte. Jeder Eintrag kann weitere Namen, ein Bild, eine kurze Zusammenfassung und Einzelheiten haben, die du selbst benennst: Rolle, Alter, die Narbe an der linken Hand.',
            'Auf Wunsch unterstreicht garret die Namen in deinem Text. Zeige auf einen Namen, und du siehst den Eintrag, ohne den Satz zu verlassen.',
          ],
          shot: { src: '/images/cast.png', alt: 'Das Figurenverzeichnis von garret mit dem Eintrag Jonathan Harker, weiteren Namen, Zusammenfassung, Rolle und Beziehung, neben einer Szene aus Dracula', caption: 'Ein Figureneintrag neben der Szene, mit englischer Oberfläche. Die Notizen sind Beispiele.' },
        },
        {
          id: 'appearances', title: 'Sieh, wer wo auftritt',
          text: ['Markiere die Figuren und Orte einer Szene, und garret macht daraus eine Übersicht des Buchs: wer in welchem Kapitel dabei ist und in welchen Szenen eine Figur vorkommt. So fällt schnell auf, wenn jemand Wichtiges seit hundert Seiten fehlt. Die Übersicht zeigt, was du markiert hast, und rät nicht anhand des Textes.'],
          shot: { src: '/images/appearances.png', alt: 'Die Ansicht „Wer wo auftritt“ in garret mit Figuren und Orten zu jeder Szene aus Dracula', caption: 'Wer wo auftritt, nach deinen eigenen Markierungen.' },
        },
        {
          id: 'bible', title: 'Baue eine Story-Bibel auf',
          text: [
            'Die Bibel besteht aus Dokumenten und Ordnern im Buch. Dort ist Platz für die Regeln der Magie, den Grundriss des Hauses, die Sprache der Matrosen oder die Liste der Dinge, denen du nicht widersprechen darfst.',
            'Du schreibst darin mit demselben Editor wie im Manuskript, die Suche findet sie, und im Export taucht sie nicht auf. Öffne eine Notiz als Referenz, und sie steht beim Schreiben neben der Szene.',
          ],
        },
        {
          id: 'outline', title: 'Schau auf die ganze Form',
          text: ['Schreib eine Inhaltsangabe zu einer Szene oder einem Kapitel und tritt einen Schritt zurück. Die Buchübersicht zeigt alles als Tabelle mit Art, Bearbeitungsstand, Wortzahl und Inhaltsangabe. Die Kartenansicht zeigt dieselben Szenen als Karten unter ihren Kapiteln. Verschiebst du dort eine Szene, folgt das Manuskript.'],
          shot: { src: '/images/outline.png', alt: 'Die Buchübersicht in garret, eine Tabelle mit Teilen, Kapiteln und Szenen aus Stolz und Vorurteil samt Wortzahlen und Inhaltsangaben', caption: 'Die Buchübersicht mit einer Inhaltsangabe zu jeder Szene.' },
        },
        {
          id: 'timeline', title: 'Bring die Ereignisse in Ordnung',
          text: ['Eine Zeitleiste hat Spuren für Figuren und Handlungsstränge. Ereignisse dauern einen Moment oder länger, tragen eine Notiz und verweisen auf die Szene, in der sie passieren. So springst du vom Ereignis direkt zur Seite.'],
          points: [
            { title: 'Dein eigener Kalender', description: 'Benenne die Monate, lege Länge und Jahreszeit fest und füge Epochen hinzu. Das hilft in einer Fantasywelt genauso wie in einer Geschichte, die in Tagen seit dem Absturz zählt.' },
            { title: 'Zweige', description: 'Lass die Zeitleiste abzweigen, um einen anderen Verlauf auszuprobieren, und markiere den Zweig, den du schreibst.' },
          ],
          shot: { src: '/images/timeline.png', alt: 'Eine Zeitleiste zu Dracula in garret mit Spuren für Jonathan Harker, Graf Dracula und Geschäftliches', caption: 'Zwei Figuren und ein Handlungsstrang auf einer Zeitleiste.' },
        },
        {
          id: 'research', title: 'Bewahre die Quellen auf',
          text: ['Importiere eine Kopie eines Fotos, eines PDFs oder eines gespeicherten Artikels, und sie liegt beim Buch, mit Quellennotiz und Quellenangabe. Verknüpfe sie mit einer Textstelle, einer Figur oder einem Eintrag der Bibel, damit du später noch weißt, woher eine Tatsache stammt. Vollständige Sicherungen enthalten diese Dateien.'],
        },
        {
          id: 'series', title: 'Schreib mehr als ein Buch',
          text: ['Fasse Bücher zu einer Reihe und Reihen zu einem Universum zusammen und filtere deine Bibliothek danach. Jedes Buch behält sein eigenes Figurenverzeichnis und seine eigene Bibel; sie werden nicht zwischen Büchern geteilt.'],
          link: { page: 'guide', hash: 'book', label: 'Das erste Buch anlegen' },
        },
      ],
    },
    editor: {
      label: 'Mit dem Lektorat arbeiten',
      documentTitle: 'Lektorat mit Word: Änderungen verfolgen und übernehmen',
      description: 'Schicke deinem Lektorat eine Szene als Word-Datei mit Änderungsverfolgung, hole die Korrekturen zurück und entscheide einzeln. garret brauchst nur du.',
      title: 'Dein Lektorat bleibt in Word.',
      intro: 'Lektorate arbeiten in Word, mit nachverfolgten Änderungen und Kommentaren. Daran muss sich für garret nichts ändern. Du schickst eine Word-Datei, sie wird bearbeitet, und die Änderungen kommen als Vorschläge zurück, über die du entscheidest.',
      teaser: 'Word-Datei verschicken, nachverfolgte Änderungen zurückholen und über jede einzeln entscheiden.',
      sections: [
        {
          id: 'round-trip', title: 'So läuft eine Prüfung ab',
          text: ['Eine Prüfung umfasst jeweils eine Szene. So bleibt jede Entscheidung nah an dem Text, den sie betrifft.'],
          steps: [
            'Öffne die Szene und bereite eine Prüfkopie vor. Bevor du sie sicherst, zeigt dir garret, welche Namen und Kommentare in die Datei kommen.',
            'Verschicke die Word-Datei. Die Änderungsverfolgung ist schon eingeschaltet.',
            'Dein Lektorat ändert den Text, kommentiert in Word und schickt die Datei zurück.',
            'Öffne die zurückgegebene Datei in garret, lies die Vorschau und ordne zu, wer die Änderungen gemacht hat.',
            'Nimm jede Änderung an oder lehne sie ab. Kommentare stehen als Diskussion daneben.',
          ],
          shot: { src: '/images/review.png', alt: 'Die Liste offener Änderungsvorschläge in garret mit Namen und Datum neben einer Szene aus Stolz und Vorurteil', caption: 'Offene Vorschläge mit Name und Datum.' },
          link: { page: 'guide', hash: 'next', label: 'Die genauen Menüschritte ansehen' },
        },
        {
          id: 'your-decision', title: 'Ohne deine Entscheidung ändert sich nichts',
          text: [
            'Die zurückgegebene Datei ersetzt nie dein Manuskript. Änderungen warten als Vorschläge, und wenn du einen ablehnst, bleibt dein Satz, wie er war.',
            'Hast du eine Stelle umgeschrieben, während die Datei unterwegs war, zeigt garret den Konflikt an, statt zu raten. Du kannst diese Änderung ablehnen, aber nicht über einen Text legen, für den sie nicht gedacht war. Änderungen, die garret nicht lesen kann, werden abgewiesen, und das Manuskript bleibt, wie es ist.',
          ],
        },
        {
          id: 'whole-manuscript', title: 'Das ganze Manuskript verschicken',
          text: [
            'Soll jemand das vollständige Buch lesen, exportiere es nach Word. Du bekommst ein Dokument mit deinen Kapiteln als Überschriften.',
            'Dieser Export führt nur in eine Richtung. Nachverfolgte Änderungen in einem ganzen Manuskript kommen nicht als Vorschläge zurück; ein Import legt ein eigenes Buch an und meldet, was dabei weggefallen ist. Nimm eine Prüfkopie für Szenen, bei denen du über jede Änderung einzeln entscheiden willst.',
          ],
        },
        {
          id: 'own-comments', title: 'Deine eigenen Notizen',
          text: ['Deine erste Lektorin oder dein erster Lektor kannst du selbst sein. Hänge eine Notiz an eine Textstelle, erledige sie, wenn das Problem weg ist, und öffne sie wieder, wenn es doch noch da war. Erledigte Notizen bleiben ausgeblendet erhalten, bis du sie sehen willst.'],
          shot: { src: '/images/comments.png', alt: 'Eine Notiz an einer ausgewählten Textstelle aus Stolz und Vorurteil in garret', caption: 'Eine Notiz an der Stelle, um die es geht. Beispielmaterial.' },
        },
        {
          id: 'passes', title: 'Mach aus Anmerkungen einen Plan',
          text: ['Ein langes Gutachten verliert seinen Schrecken, wenn daraus eine Liste wird. Halte die Arbeit als Aufgaben fest, zu einer Szene oder zum ganzen Buch, und ordne sie in Durchgänge: erst der Aufbau, dann die Dialoge, dann die Kommas. Von einer Aufgabe aus kommst du direkt zur Szene.'],
        },
        {
          id: 'history', title: 'Behalte, was du streichst',
          text: ['Frühere Fassungen einer Szene bleiben in ihrem Verlauf. Vergleiche eine davon mit dem aktuellen Text und stelle sie wieder her, wenn die Streichung ein Fehler war. Mach vor einer großen Überarbeitung einen benannten Schnappschuss des ganzen Manuskripts. Lege außerdem eine getrennte Sicherung an, denn der Verlauf steckt im Buch selbst.'],
          shot: { src: '/images/history.png', alt: 'Der Szenenverlauf in garret vergleicht eine frühere Fassung des Anfangs von Alice im Wunderland mit dem aktuellen Text', caption: 'Eine frühere Fassung im Vergleich mit der Szene, wie sie jetzt ist.' },
        },
      ],
    },
    publish: {
      label: 'Buch veröffentlichen',
      documentTitle: 'Vom Manuskript zu EPUB, Word und PDF',
      description: 'Gestalte und exportiere dein Buch mit garret: EPUB mit Cover und Inhaltsverzeichnis, Word, Markdown und PDF-Korrekturabzug, mit Seitengrößen und Pseudonymen.',
      title: 'Vom Manuskript zum Buch.',
      intro: 'Wenn der Entwurf das Haus verlassen darf, setzt garret ihn, zeigt ihn dir und schreibt die Datei. Das geht so oft du willst, auch während du noch schreibst.',
      teaser: 'Seiten gestalten, prüfen und als EPUB, Word oder PDF-Korrekturabzug exportieren.',
      sections: [
        {
          id: 'formats', title: 'Wähle die Datei, die du brauchst',
          text: [],
          points: [
            { title: 'EPUB', description: 'Für E-Reader und E-Book-Shops. Mit Titelseite, Inhaltsverzeichnis und vorderem Cover.' },
            { title: 'Word (.docx)', description: 'Für Agenturen, Lektorate und Verlage, die ein Dokument haben möchten.' },
            { title: 'PDF-Korrekturabzug', description: 'Um das Buch als Seiten zu lesen oder Testlesenden zu geben. Verfügbar unter Linux und Windows.' },
            { title: 'Markdown', description: 'Reiner Text, der sich überall öffnen lässt, heute und in zwanzig Jahren.' },
          ],
        },
        {
          id: 'preview', title: 'Ansehen, bevor du sicherst',
          text: ['EPUB und PDF öffnen sich als Vorschau neben deinem Text. Du kannst die Seite in einem E-Reader- oder Tablet-Rahmen zeigen und die Vorschau auffrischen lassen, sobald du aufhörst zu tippen. Der Rahmen ist eine Annäherung: Jeder E-Reader setzt eine Seite auf seine Weise.'],
          shot: { src: '/images/epub.png', alt: 'Die EPUB-Vorschau in garret neben einer Szene aus Stolz und Vorurteil, mit Titelseite und Inhaltsverzeichnis', caption: 'Die EPUB-Vorschau neben dem Manuskript, mit englischer Oberfläche.' },
        },
        {
          id: 'design', title: 'Gestalte die Seiten',
          text: ['Beginne mit der Vorlage für Belletristik oder Sachbuch und ändere, was du willst. Eine Gestaltung lässt sich sichern und im nächsten Band einer Reihe wiederverwenden.'],
          points: [
            { title: 'Seitengröße', description: '5 x 8 Zoll, Digest, Trade (6 x 9 Zoll) und Groß, außerdem A4, A5, B5 und US Letter.' },
            { title: 'Ränder', description: 'Innen, außen, oben und unten, in Millimetern oder Zoll.' },
            { title: 'Kapitelanfänge', description: 'Oben auf der Seite, ein Drittel tiefer oder auf halber Höhe. Dazu eine Initiale oder eines von sieben Ornamenten.' },
            { title: 'Schrift', description: 'Neue Belletristik beginnt mit Crimson Pro, die garret mitbringt. Im EPUB haben die Einstellungen des Lesegeräts das letzte Wort.' },
          ],
          shot: { src: '/images/pdf.png', alt: 'Der PDF-Korrekturabzug in garret im Format Trade mit der Titelseite von Stolz und Vorurteil neben dem Manuskript', caption: 'Ein PDF-Korrekturabzug im Format Trade.' },
        },
        {
          id: 'pages', title: 'Ergänze die übrigen Seiten',
          text: ['Widmung, Vorwort, Danksagung, Nachwort und Literaturverzeichnis schreibst du als eigene Seiten. Sie stehen vor oder nach der Geschichte und werden getrennt gezählt. Füge Umschläge für vorn und hinten hinzu, und garret sagt dir, ob das Bild genug Pixel für deine Seitengröße hat. Das EPUB enthält nur das vordere Cover.'],
        },
        {
          id: 'pen-names', title: 'Halte deine Namen auseinander',
          text: [
            'Wenn du unter mehreren Namen schreibst, bekommt jedes Pseudonym eine eigene Biografie, einen Verlag und einen Rechtevermerk. Ein Buch behält die Angaben, die es bekommen hat. Änderst du später das Pseudonym, bleibt ein bereits erschienenes Buch unverändert.',
            'Vor dem Export sucht garret im Buch nach deinen anderen Pseudonymen und hält an, wenn es eines findet. Es kennt nur die Namen, die du ihm genannt hast. Orts- und Kameradaten werden aus den Bildern in exportierten Dateien entfernt.',
          ],
        },
        {
          id: 'limits', title: 'Was garret anderen überlässt',
          text: ['Das PDF ist ein Korrekturabzug und keine Datei für die Druckerei: Es hat keinen Anschnitt und keine Doppelseiten, und der Text steht im Flattersatz. garret lädt nichts in Shops hoch und prüft deren Regeln nicht. Sieh dir dein EPUB deshalb vor der Veröffentlichung in der Vorschau des Shops an.'],
          link: { page: 'guide', hash: 'next', label: 'Die Exportschritte ansehen' },
        },
      ],
    },
  },
  faq: {
    label: 'Fragen',
    documentTitle: 'Fragen zu Kosten, Datenschutz, KI und Export',
    description: 'Ist garret kostenlos? Geht es offline, nutzt es KI, synchronisiert es, öffnet es Word-Dateien? Kurze Antworten zu Kosten, Datenschutz, Geräten und Export.',
    title: 'Fragen, klar beantwortet.',
    intro: 'Was Schreibende meist wissen wollen, bevor sie einem Programm einen Roman anvertrauen.',
    groups: [
      {
        id: 'basics', title: 'Das Wichtigste',
        questions: [
          { id: 'free', question: 'Ist garret wirklich kostenlos?', answer: ['Ja. Alle Funktionen sind kostenlos, ohne Testphase, Abo oder Bezahlversion. garret ist freie Software unter der GPL, also dürfen alle den Quellcode lesen und verändern. Wenn du die Arbeit unterstützen möchtest, kannst du ein Trinkgeld geben; davon hängt aber nichts ab.'] },
          { id: 'offline', question: 'Brauche ich Internet oder ein Konto?', answer: ['Weder noch. Nach der Installation funktioniert garret offline. Unter Windows lädt die erste Installation eventuell Microsofts Komponente WebView2 herunter, falls sie auf deinem Computer fehlt.'] },
          { id: 'platforms', question: 'Auf welchen Geräten läuft es?', answer: ['Unter Linux, Windows (Intel, AMD und ARM), macOS (Apple Silicon und Intel) und Android. Für iPhone, iPad und ChromeOS gibt es keine Version.'], link: { page: 'downloads', label: 'Download auswählen' } },
          { id: 'languages', question: 'Welche Sprachen spricht die App?', answer: ['Die Oberfläche gibt es auf Deutsch und Englisch. Auf dem Desktop wechselst du in den Einstellungen; unter Android richtet sich die App nach deinem Gerät.'] },
          { id: 'ready', question: 'Taugt es schon für ein richtiges Buch?', answer: ['garret ist eine frühe Alpha-Version und ändert sich schnell. Halte eine getrennte Sicherung bereit und lege vor jedem Update eine neue an. Wenn du unsicher bist, beginne mit der Kopie eines einzelnen Kapitels.'], link: { page: 'guide', hash: 'backup', label: 'So sicherst du dein Buch' } },
          { id: 'only-novels', question: 'Ist es nur für Romane gedacht?', answer: ['Nein. Du kannst ein Buch auch als kurze Prosa, Sachbuch oder Geschichtensammlung anlegen. Die Werkzeuge sind aber vor allem auf erzählende Texte ausgerichtet.'] },
        ],
      },
      {
        id: 'your-work', title: 'Deine Arbeit und deine Daten',
        questions: [
          { id: 'ai', question: 'Nutzt garret KI, oder trainiert es mit meinen Texten?', answer: ['Nein. garret hat keine KI-Funktionen und lädt dein Manuskript nicht hoch. Berichte über wiederholte Wörter und Ähnliches sind einfache Prüfungen, die auf deinem eigenen Computer laufen.'] },
          { id: 'where', question: 'Wo liegen meine Bücher?', answer: ['Auf deinem eigenen Datenträger, unter Documents/Books, solange du keinen anderen Ordner wählst. Jedes Buch ist eine Datei; Bilder und Recherche liegen in Ordnern daneben.'] },
          { id: 'encrypted', question: 'Sind meine Bücher verschlüsselt?', answer: ['Das Buch, an dem du arbeitest, nicht. Verschlüsselte Archive sind getrennte Kopien, die du selbst erstellst. Die optionale PIN-Sperre unter Linux und Windows verbirgt die App auf dem Bildschirm, verschlüsselt aber keine Dateien. Wenn andere an deinen Datenträger kommen, nutze die Festplattenverschlüsselung deines Systems.'] },
          { id: 'sync', question: 'Synchronisiert es zwischen Computer und Handy?', answer: ['Nicht automatisch. Du exportierst ein Buch auf dem einen Gerät als verschlüsseltes Archiv und importierst es auf dem anderen. Der Import ist eine eigene Kopie. garret führt die beiden nicht zusammen, also entscheide dich, in welcher du schreibst.'], link: { page: 'guide', hash: 'android', label: 'Ein Buch auf Android mitnehmen' } },
          { id: 'cloud-folder', question: 'Kann mein Buch in Dropbox, OneDrive oder iCloud liegen?', answer: ['Lass das Arbeitsbuch außerhalb synchronisierter Ordner. Ein Synchronisierungsprogramm kann ein Buch mitten im Speichern kopieren. Für verschlüsselte Archive ist ein synchronisierter Ordner dagegen ein guter Platz.'] },
          { id: 'lost-key', question: 'Was passiert, wenn ich meinen Wiederherstellungsschlüssel verliere?', answer: ['Dann kannst du die damit erstellten Archive nicht mehr öffnen, und niemand kann sie für dich retten. Bewahre eine zweite Kopie des Schlüssels getrennt von den Archiven auf.'] },
        ],
      },
      {
        id: 'moving', title: 'Einziehen und ausziehen',
        questions: [
          { id: 'existing-draft', question: 'Kann ich einen angefangenen Entwurf mitbringen?', answer: ['Ja, aus einer Word- oder Markdown-Datei. Aus deinen Überschriften werden Teile, Kapitel und Szenen. garret legt ein neues Buch an, lässt deine Datei unverändert und sagt dir, was es nicht übernehmen konnte. Wenn du in einem anderen Programm schreibst, exportiere dort zuerst nach Word oder Markdown.'], link: { page: 'guide', hash: 'import', label: 'So funktioniert der Import' } },
          { id: 'leave', question: 'Bekomme ich meine Texte wieder heraus?', answer: ['Ja. Du kannst jederzeit nach Markdown, Word oder EPUB exportieren. Außerdem kannst du neben dem Buch einen lesbaren Ordner mit Markdown-Dateien führen, damit dein Text auch ohne garret lesbar bleibt.'] },
          { id: 'editor-needs', question: 'Braucht mein Lektorat garret?', answer: ['Nein. Dein Lektorat arbeitet in Word mit nachverfolgten Änderungen und Kommentaren, und du holst die Änderungen zurück.'], link: { page: 'editor', label: 'So läuft eine Prüfung in Word' } },
          { id: 'print-pdf', question: 'Kann ich ein PDF für den Druck erstellen?', answer: ['Unter Linux und Windows kannst du einen PDF-Korrekturabzug zum Lesen und Weitergeben erstellen. Druckfertig ist er nicht. Gib für den Druck den Word-Export in ein Satzprogramm oder an eine Person, die Bücher setzt.'], link: { page: 'publish', label: 'Formate und Buchgestaltung' } },
        ],
      },
      {
        id: 'help', title: 'Hilfe',
        questions: [
          { id: 'antivirus', question: 'Warum warnt mich Windows oder macOS vor dem Download?', answer: ['Der Windows-Installer kann SmartScreen auslösen, und die macOS-Builds sind nicht von Apple notarisiert. Auf der Downloadseite steht, was du sehen wirst und wie du prüfst, ob deine Datei wirklich von uns stammt.'], link: { page: 'downloads', label: 'Installation und Prüfung' } },
          { id: 'problem', question: 'Etwas funktioniert nicht. Wo frage ich nach?', answer: ['Nutze Problem melden unten auf dieser Seite oder schreib eine E-Mail. Nenne deine garret-Version, dein System und was du gerade getan hast. Lass persönliche Angaben und Manuskripttext weg, denn Meldungen auf GitHub sind öffentlich.'] },
        ],
      },
    ],
  },
};
