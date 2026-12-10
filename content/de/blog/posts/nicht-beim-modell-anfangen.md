---
title: "Nicht beim Modell anfangen"
description: "Wie ein Forward Deployed Engineer einen Ablauf zerlegt, bevor er KI einsetzt: den echten Ablauf finden, jeden Schritt sortieren, erst dann bauen. Mit drei Beispielen und einer Übung für die nächste Woche."
date: 2026-12-10
draft: false
translationKey: start-with-the-work
teaser:
  tiles:
    - {k: "01 · Nötig?", b: "Löschen", s: "Kein Schritt, kein Problem", variant: del}
    - {k: "02 · Feste Regeln?", b: "Code", s: "Deterministisch, testbar"}
    - {k: "03 · Entscheidung?", b: "Mensch", s: "Freigaben bleiben bei Menschen"}
    - {k: "04 · Der Rest", b: "Agent", s: "Prüfbar gegen Dokumente", variant: agent}
tags:
  - agentische-workflows
  - best-practices
---
Fast jedes Gespräch über KI beim Kunden beginnt mit derselben Frage. Welches Modell nehmen wir? Manchmal kommt sie als Liste von Use Cases, manchmal als Ausschreibung für eine Plattform. Die Frage ist berechtigt. Sie kommt nur zu früh.

Ich will in diesem Beitrag zeigen, warum. Und ich will zeigen, wie ich stattdessen vorgehe, wenn ich als Forward Deployed Engineer (FDE) einen Ablauf beim Kunden übernehme. Am Ende steht eine Übung, die man nächste Woche selbst machen kann.

## Ein Ablauf, den jeder kennt

Nehmen wir die Urlaubsplanung in einem Team. Es gibt ein Personalsystem, in dem man Urlaub einträgt. Es gibt einen geteilten Kalender. Und es gibt einen Chat, in dem man vorher fragt.

Das System ist einfach. Ein Antrag, eine Freigabe, fertig. So steht es auch in der Prozessbeschreibung.

Im Alltag sieht es anders aus. Zwei Leute aus demselben Modul sollen nicht gleichzeitig weg sein. Wer schulpflichtige Kinder hat, bekommt die Sommerferien zuerst. Vor einem Release fragt man die Teamleitung, bevor man überhaupt einen Antrag stellt. Keine dieser Regeln steht im System. Sie stehen in Köpfen, im Chatverlauf und in einer Tabelle, die eine Kollegin seit Jahren pflegt.

Würde man diesen Ablauf jetzt „mit KI verbessern“, was würde man bauen? Vermutlich einen Assistenten, der Urlaubsanträge ausfüllt. Das Ausfüllen war nie das Problem.

## Jetzt dasselbe in einem Konzern

Der folgende Fall ist ausgedacht. Die Abläufe dahinter gibt es in vielen Unternehmen.

Ein Konzern hat ein gutes Prognosesystem. Es sagt voraus, welchen Anteil jede Produktklasse in jedem Markt haben wird. Danach beginnt die Handarbeit. Planerinnen und Planer verteilen die Bedarfe auf Werke auf drei Kontinenten. Jedes Werk hat eigene Feiertage, Sperrzeiten für Linienumbauten und begrenzte Zwischenlager. Nicht jedes Werk darf jeden Markt beliefern.

Auf dem Papier ist das ein Diagramm mit fünf Kästen. Petra, die erfahrenste Planerin, hat drei Bildschirme. Links die Prognose, in der Mitte die Kapazitäten, rechts ihre eigene Tabelle. Auf die Frage, was darin steht, sagt sie: „Alles, was nicht stimmt.“

Der Auftrag an den Dienstleister lautet, die Verteilung mit KI zu automatisieren. Die Urlaubsplanung hat schon gezeigt, wo das hinführt, wenn man beim Modell anfängt.

## Den echten Ablauf finden

Bevor irgendetwas gebaut wird, braucht es den Ablauf, wie er wirklich läuft. Dafür gibt es zwei Quellen, und man braucht beide.

Die erste Quelle sind die Menschen. Ich empfehle ganze Tage neben den Leuten, die die Arbeit machen, statt einstündiger Interviews. Im Interview erzählt man den Ablauf, wie er gedacht ist. Am Schreibtisch sieht man die Umwege. Sie fallen niemandem mehr auf, weil sie seit Jahren dazugehören. Hier erfährt man, *warum* etwas passiert. Petra senkt die Dezembermenge für ein Werk, weil es vor dem dortigen Feiertag nie schafft, was im Plan steht.

Die zweite Quelle sind die Spuren in den Systemen. Versionsstände der Tabellen, Änderungshistorien, E-Mail-Verkehr, Tickets. Sie zeigen, *was* tatsächlich passiert und wie oft. Sie zeigen auch, wie lange ein Vorgang liegt und wie lange wirklich daran gearbeitet wird. Der Unterschied ist meist größer, als alle Beteiligten schätzen.

Erst beides zusammen ergibt den echten Ablauf. Im Fall hat das neue Diagramm doppelt so viele Kästen wie das alte. An manchen steht ein Name statt eines Systems. Wo ein Name steht, fehlt eine Regel.

Dabei klärt sich noch eine zweite Frage: Wem gehört der Ablauf? Im Fall hat ein Sponsor das Projekt beantragt. Die eigentliche Kundin ist aber die Leiterin der Programmplanung. Sie muss am Ende mit dem Ergebnis arbeiten und es vertreten. Wer das zu spät merkt, baut für den Falschen.

## Jeden Schritt sortieren

Liegt der echte Ablauf auf dem Tisch, geht man ihn Schritt für Schritt durch. Für jeden Schritt stelle ich drei Fragen, und zwar in dieser Reihenfolge.

<figure>
  <img src="/img/blog/vier-toepfe-de.svg" alt="Drei Fragen sortieren jeden Schritt in einen von vier Töpfen: streichen, Code, Mensch oder Agent" width="760" height="500" loading="lazy">
  <figcaption>Die vier Töpfe. Ein Agent bekommt nur, was nach dem Streichen, dem Code und den Entscheidungen der Menschen übrig bleibt.</figcaption>
</figure>

**Braucht es den Schritt überhaupt?** Viele Schritte gleichen nur einen anderen, unzuverlässigen Schritt aus. Eine zweite Abstimmung per E-Mail etwa, weil man der Tabelle nicht traut. Solche Schritte werden gestrichen, nicht automatisiert.

**Folgt er festen Regeln?** Dann wird er normaler Code. Kapazitäten, Feiertage, Lagergrenzen sind Regeln. Auch Petras Wissen über das Werk vor dem Feiertag wird eine Regel, sobald es jemand aufschreibt.

**Wird hier entschieden oder freigegeben?** Dann bleibt der Schritt beim Menschen. Freigeben, verhandeln und verantworten delegiert man nicht an ein Modell.

Was danach übrig bleibt, bekommt ein Agent. Das sind Schritte mit unstrukturierten Eingaben, bei denen ein Urteil nötig ist, das sich aber prüfen lässt. Der Auftrag des Agenten ist eng. Er bereitet vor und hört dann auf.

Die Reihenfolge ist der Kern. Wer beim Modell anfängt, sucht Aufgaben für das Modell. Wer beim Streichen anfängt, merkt oft, dass ein guter Teil der Arbeit gar keine Intelligenz braucht. Sie braucht nur weniger Schritte.

## Drei Beispiele, dasselbe Muster

Das Muster ist immer gleich: Papier gegen Wirklichkeit, dann sortieren. Die Beispiele sind Skizzen ohne Ergebniszahlen. Es geht um die Zuordnung, nicht um eine Erfolgsmeldung.

### Vom Marktsignal zum Werksprogramm

| Schritt im echten Ablauf | Topf | Warum |
|---|---|---|
| Mengen mit den Werken in der Tabelle und noch einmal per E-Mail abstimmen | Streichen (die zweite Runde) | Die E-Mail gleicht eine unzuverlässige Tabelle aus |
| Kapazitäten, Feiertage und Sperrzeiten anwenden | Code | feste Regeln |
| Petras Wissen über einzelne Werke | Code, sobald es aufgeschrieben ist | Kopfwissen wird zur Regel |
| Marktsignale aus Nachrichten einordnen | Agent | unstrukturierter Text, Urteil nötig, prüfbar |
| Verteilungsvorschlag mit Begründung vorbereiten | Agent | bereitet vor, hört auf |
| Verteilung freigeben | Mensch | Verantwortung für Werke und Märkte |

Der Sponsor hat bei dieser Tabelle zweimal hingeschaut. Er hatte ein KI-Projekt beantragt, und nur zwei von sechs Zeilen landen beim Agenten. Er bekommt trotzdem eins. Es ist nur kleiner als gedacht, und der größere Gewinn steckt in Regeln, die bisher niemand aufgeschrieben hatte.

### Reklamationen bei einem Maschinenbauer

Auf dem Papier hat die Reklamation vier Schritte: Eingang, Analyse, Maßnahme, Antwort. Im echten Ablauf wird jede Reklamation im Ticketsystem und zusätzlich in einer Excel-Liste der Qualität erfasst. Jemand fragt beim Vertrieb die Seriennummer nach. Ein Ingenieur sucht auf einem Laufwerk nach ähnlichen alten Fällen. Die Qualitätsleitung entscheidet über Kulanz.

| Schritt im echten Ablauf | Topf | Warum |
|---|---|---|
| Reklamation zusätzlich in die Excel-Liste übertragen | Streichen | doppelte Erfassung |
| Seriennummer prüfen, Baujahr und Garantie ermitteln | Code | Nachschlagen in Stammdaten |
| Ähnliche Altfälle finden und zusammenfassen | Agent | unstrukturierte Berichte, Ergebnis prüfbar |
| Entwurf für Bericht und Antwort vorbereiten | Agent | bereitet vor, hört auf |
| Ursache bestätigen, über Kulanz entscheiden, Antwort freigeben | Mensch | Haftung und Kundenbeziehung |

### Vom Kundentermin zum Angebot beim Dienstleister

Das Beispiel liegt mir am nächsten, weil es unser eigenes Geschäft ist. Nach einem Kundentermin liegen Notizen in drei Formen vor. Die Schätzung entsteht aus dem letzten ähnlichen Angebot. Die Personalanfrage läuft per Mail. Die Freigabe geht oft zweimal durch dieselben Hände.

| Schritt im echten Ablauf | Topf | Warum |
|---|---|---|
| Zweite Freigaberunde, obwohl der Rahmen eingehalten ist | Streichen | prüft, was schon geprüft ist |
| Tagessätze, Rabattgrenzen und Pflichtbausteine anwenden | Code | feste Regeln |
| Notizen zu Anforderungen strukturieren, ähnliche Angebote finden | Agent | unstrukturiert, prüfbar |
| Angebotsentwurf vorbereiten | Agent | bereitet vor, hört auf |
| Umfang verhandeln, Preis freigeben, unterschreiben | Mensch | Verantwortung gegenüber dem Kunden |

## Bevor gebaut wird

Mit der Sortierung ist noch nichts gebaut. Drei Dinge kommen vorher, und sie unterscheiden einen FDE-Einsatz von einem Proof of Concept.

Erstens wird gemessen, wie es heute läuft. Ohne diesen Ausgangspunkt kann später niemand sagen, ob das System etwas verbessert hat.

Zweitens entstehen Testfälle, bevor das Modell gewählt wird. Die besten Quellen sind die Korrekturen der Fachleute. Jede Änderung, die Petra in den letzten Jahren an einem Plan gemacht hat, ist ein möglicher Testfall: Hier lag das System falsch, und so wäre es richtig gewesen.

Drittens kommt das Modell zuletzt, und es bleibt austauschbar. Modelle ändern sich alle paar Monate. Der sortierte Ablauf, die Regeln im Code und die Testfälle bleiben. Mit ihnen lässt sich ein neues Modell in Tagen prüfen statt in Monaten.

Und am Ende steht die Übergabe. Den Ablauf müssen Fachbereich und Betrieb tragen, nicht der FDE. Im Fall stellen deshalb die Leiterin der Programmplanung und Petra das Ergebnis im Vorstand vor. Das ist für mich der letzte Meter.

## Wer das kann

Diese Arbeit verlangt drei Dinge auf einmal. Man muss die Arbeit der Fachleute so gut verstehen, dass man die richtigen Fragen stellt. Man muss Software bauen, die in bestehenden Systemen läuft. Und man muss beurteilen können, ob ein Agent gut genug arbeitet, also Testfälle und Messungen aufsetzen.

Dazu kommt etwas, das in keiner Stellenanzeige ganz oben steht. Man muss es aushalten, einem Sponsor zu sagen, dass sein KI-Projekt kleiner wird. Genau diese Mischung meine ich, wenn ich vom Forward Deployed Engineer spreche.

## Eine Woche zum Ausprobieren

Wer das Vorgehen ausprobieren will, braucht keinen Kunden. Ein eigener Ablauf reicht.

**Montag:** Einen Ablauf wählen, der jede Woche wiederkommt. Aufschreiben, wie er laut Beschreibung läuft. Mehr als sieben Kästen sollten es nicht sein.

**Dienstag:** Den Ablauf einmal wirklich durchlaufen, bei sich selbst oder neben einer Kollegin. Jeden Schritt notieren, auch Nachfragen und Wartezeiten. Dazu jeweils, warum er passiert.

**Mittwoch:** Die Spuren holen. Mails, Tickets, Versionsstände. Wie lange liegt ein Vorgang, und wie lange wird daran gearbeitet?

**Donnerstag:** Jeden Schritt durch die drei Fragen schicken. Streichen, Code, Mensch, Agent. Ehrlich bleiben, wenn der Agent-Topf klein ausfällt.

**Freitag:** Drei Testfälle aus echten Korrekturen aufschreiben. Und eine Person benennen, der der Ablauf gehört.

## Selbst sortieren

Zum Schluss fünf Schritte aus einer Rechnungsprüfung. In welchen Topf gehören sie? Die Auflösung steckt hinter jedem Schritt.

<div class="accordions-group">
<details class="accordion">
<summary class="accordion__title">Eine Rechnung wird ausgedruckt, abgezeichnet und wieder eingescannt.</summary>
<div class="accordion__body">

**Streichen.** Der Schritt existiert, weil früher Papier unterschrieben wurde. Die Freigabe lässt sich im System dokumentieren.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Rechnungsbetrag mit Bestellung und Wareneingang abgleichen.</summary>
<div class="accordion__body">

**Code.** Ein Abgleich von drei Belegen folgt festen Regeln und Toleranzen.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Eine Abweichung über der Toleranz akzeptieren oder zurückweisen.</summary>
<div class="accordion__body">

**Mensch.** Hier wird entschieden, und jemand muss es verantworten.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Aus einem freien Anschreiben des Lieferanten herauslesen, worauf sich eine Gutschrift bezieht.</summary>
<div class="accordion__body">

**Agent.** Unstrukturierter Text, das Ergebnis lässt sich gegen die Belege prüfen.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Für die Rückfrage beim Lieferanten eine Mail mit allen relevanten Belegen vorbereiten.</summary>
<div class="accordion__body">

**Agent, dann Mensch.** Der Agent bereitet vor und hört auf. Abgeschickt wird die Mail von einem Menschen.

</div>
</details>
</div>

## Kurz gesagt

1. Nicht beim Modell anfangen, sondern beim Ablauf.
2. Den echten Ablauf finden: neben den Menschen sitzen und die Spuren lesen.
3. Messen, wie lange ein Vorgang liegt und wie lange daran gearbeitet wird.
4. Klären, wem der Ablauf gehört.
5. Sortieren, in dieser Reihenfolge: streichen, Code, Mensch, Agent.
6. Testfälle aus echten Korrekturen schreiben, bevor das Modell gewählt wird.
7. Bauen, messen, übergeben.

## Zum Weiterlesen

- **[Warum man die Rolle des Forward Deployed Engineers jetzt verstehen muss](/de/blog/warum-die-fde-rolle-jetzt-zaehlt/).** Mein Beitrag dazu, was die Rolle ausmacht.
