---
title: "Don't automate the mess"
description: "Wer einen ungeklärten Prozess mit KI automatisiert, bekommt ein schnelleres Durcheinander. Ein Vorgehen in sechs Schritten, erzählt an einer 8D-Reklamation beim Automobilzulieferer."
date: 2026-12-10
draft: false
translationKey: start-with-the-work
teaser:
  tiles:
    - {k: "01 · Nötig?", b: "Streichen", s: "Nacharbeit fällt ersatzlos weg", variant: del}
    - {k: "02 · Feste Logik?", b: "Regel", s: "Kein Ermessen, klassisch gebaut"}
    - {k: "03 · Vorbereiten?", b: "Agent", s: "Bereitet vor, dann Stopp", variant: agent}
    - {k: "04 · Der Rest", b: "Mensch", s: "Gibt frei, verhandelt, unterschreibt"}
tags:
  - agentische-workflows
  - best-practices
---
Ein Automobilzulieferer baut Fahrwerks- und Antriebskomponenten in zwölf Werken. Eines Morgens kommt eine Reklamation von einem Autohersteller. Für solche Fälle gibt es den 8D-Prozess, einen Standard in acht Disziplinen mit festen Fristen. Der Kunde schaut genau hin, wie schnell eine Sofortmaßnahme steht und wann der Bericht kommt.

Die Fristen werden trotzdem gerissen. Die Berichte entstehen aus Excel und E-Mail. Die Qualitätsleitung des Konzerns will das ändern und bekommt einen klaren Auftrag mit: den Prozess mit KI-Agenten beschleunigen.

Was würde man bauen? Diese Frage begleitet mich durch das ganze Projekt. Die Antwort kommt erst am Ende.

::: callout Hinweis
Der Fall ist ein Szenario, wie ich es aus Projekten kenne. Unternehmen und Zahlen sind Beispielwerte.
:::

## „Bei uns ist das anders“

Die erste Welle umfasst fünf Werke. Alle arbeiten auf SAP S/4HANA, alle nach demselben 8D-Standard. Auf dem Papier ist das ein Prozess.

In jedem Werk hören wir zuerst denselben Satz: „Bei uns ist das anders.“ Ich habe gelernt, diesen Satz ernst zu nehmen. Also gehen wir hin. Wir führen Gespräche, aber nicht im Besprechungsraum, sondern am Arbeitsplatz. Dort zeigt eine Qualitätsingenieurin die Excel-Liste, die sie seit Jahren pflegt. Ein Kollege erklärt, warum er bei bestimmten Kunden lieber noch einmal im Stammwerk nachfragt. Die Gespräche liefern das *Warum*.

Parallel lassen wir Agenten die Spuren in den Systemen lesen. In SAP QM liegt jeder Fall mit jedem Zeitstempel. Im alten CAQ-System, in Sammelpostfächern und auf SharePoint liegt der Rest: Freigabe-Mails, Übersetzungen, im Chat geklärte Ausnahmen. Dieses Process Mining liefert das *Was*, und zwar für jeden Fall, nicht nur für die, an die sich jemand erinnert. Es schaut auf den Prozess, nicht auf einzelne Personen. Es geht darum, wo die Arbeit hängt, nicht darum, wer langsam ist.

Erst beides zusammen ergibt den echten Prozess. Und die Werke haben recht. Werk 03 erledigt alles in SAP QM und kommt mit neun Schritten aus. Werk 08 pflegt jede Reklamation doppelt, im CAQ-System und in SAP, fasst zweimal nach und braucht sechzehn Schritte. Das Stammwerk kommt auf siebzehn Schritte mit sechs Beteiligten.

Fünf Werke, fünf Wege. Hätten wir den Auftrag wörtlich genommen, hätten wir fünf Automatisierungen gebaut. Jede davon hätte das Durcheinander nur schneller gemacht.

## Wo die Zeit hingeht

Die Daten zeigen noch etwas. Wir vergleichen die Durchlaufzeit einer Reklamation mit der Zeit, in der wirklich jemand daran arbeitet. Bis zur Sofortmaßnahme vergehen dreieinhalb Tage. Gearbeitet wird in dieser Zeit wenige Stunden.

Der Rest ist Warten. Auf die Zweitprüfung im Stammwerk, auf eine Übersetzung, auf eine Antwort aus dem Sammelpostfach. Das Warten ist der Prozess. Ein Agent, der die Arbeitsstunden noch kürzer macht, ändert an den Tagen davor wenig.

## Wem der Prozess gehört

Der nächste Schritt hat nichts mit KI zu tun, und er ist vielleicht der wichtigste. Der Prozess braucht eine Person, die ihn über alle Werke hinweg verantwortet. Hier ist das die Qualitätsleitung des Konzerns. Sie stellt das Team in jedem Werk selbst vor. Ohne diesen Durchgriff hätte jedes Werk seine Variante einzeln verteidigt.

In denselben Schritt gehören Betriebsrat und Datenschutz. Wir binden sie ein, bevor das Mining startet. So erklären wir es, bevor es Gerüchte gibt, und nicht danach.

## Jeden Schritt einordnen

Jetzt liegt der echte Prozess auf dem Tisch, mit allen siebzehn Schritten des Stammwerks. Wir gehen ihn Schritt für Schritt durch. Jeder Schritt landet in genau einer von vier Kategorien, und die Reihenfolge ist die Methode.

<figure>
  <img src="/img/blog/vier-toepfe-de.svg" alt="Drei Fragen ordnen jeden Schritt in eine von vier Kategorien: streichen, Regel, Agent oder Mensch" width="760" height="500" loading="lazy">
  <figcaption>Die vier Kategorien in ihrer Reihenfolge. Erst streichen, dann Regeln, dann Agenten. Was übrig bleibt, entscheidet ein Mensch.</figcaption>
</figure>

Zuerst fragen wir, ob es den Schritt überhaupt braucht. Die doppelte Erfassung im CAQ-System braucht es nicht. Das Nachfassen auch nicht, es gleicht nur aus, dass niemand weiß, wo ein Fall gerade steht. Die Zweitprüfung im Stammwerk existiert, weil man den Berichten der Werke nicht traut. Diese Schritte werden gestrichen, nicht automatisiert.

Dann fragen wir, was fester Logik folgt. Fristen überwachen, eine Charge sperren, den Bestand prüfen: Das braucht kein Sprachmodell. Es wird klassisch gebaut.

Was dann übrig bleibt und sich vorbereiten lässt, bekommt ein Agent. Er erfasst die Reklamation und ordnet sie zu. Er sucht ähnliche alte 8D-Berichte und Hinweise aus der FMEA und bereitet die Ursachenanalyse vor. Er schreibt den Entwurf des Berichts. Dann stoppt er.

Der Rest bleibt beim Menschen. Die Sofortmaßnahme freigeben, die Ursache bestätigen, den Bericht an den Kunden senden. Hier wird Verantwortung übernommen, und die lässt sich nicht delegieren.

Aus siebzehn Schritten werden sieben, und sie gelten für alle fünf Werke:

1. Reklamation erfassen und zuordnen (Agent)
2. Sofortmaßnahme vorbereiten (Agent)
3. Sofortmaßnahme freigeben (Mensch)
4. Ursachenanalyse vorbereiten (Agent)
5. Ursache und Maßnahme bestätigen (Mensch)
6. 8D-Bericht erstellen (Agent)
7. Bericht freigeben und senden (Mensch)

Die Agenten lesen und schreiben direkt in SAP QM. Die Freigabestufen bleiben dieselben, die Verantwortung auch. Der Audit-Trail nach IATF 16949 ist lückenlos.

## Vorher messen, nachher messen

Bevor wir bauen, messen wir. Drei Kennzahlen kommen an die Wand: die Zeit bis zur Sofortmaßnahme, der Anteil fristgerechter 8D-Berichte und der Aufwand je Reklamation. Im Szenario stehen dort dreieinhalb Tage, 41 Prozent und 16 Stunden.

Dann wird der Prozess einmal gebaut und in alle fünf Werke ausgerollt. Weil alle auf demselben Systemstand arbeiten, entsteht die Integration nur einmal. Danach messen wir erneut. Im Szenario steht die Sofortmaßnahme nach 18 Stunden, 92 Prozent der Berichte kommen fristgerecht, und der Aufwand sinkt auf fünf Stunden.

Die zweite Messung ist der einzige Beweis, dass es gewirkt hat. Ohne die erste gäbe es nichts, womit man sie vergleichen könnte.

## Was die Antwort war

Was haben wir also gebaut? Weniger, als der Auftrag vermuten ließ. Den größten Teil der Wirkung bringen die gestrichenen Schritte und der eine gemeinsame Prozess. Die Agenten machen den Rest schneller, aber sie hätten das Durcheinander allein nicht aufgelöst.

Dafür brauchte es drei Fähigkeiten zugleich. Jemand musste die Qualität so gut verstehen, dass er wusste, welche Prüfung Formsache ist und wer wirklich entscheidet. Jemand musste die Agenten in SAP bauen, mit Berechtigungen und einem Rollback. Und jemand musste belegen, wofür man dem Modell trauen kann, und das nachvollziehbar dokumentieren. Kaum eine Person vereint alle drei. Deshalb ist Forward Deployed Engineering für mich Teamarbeit, direkt im Prozess des Kunden.

Dasselbe Muster sehe ich überall, bei Rabattfreigaben im Vertrieb genauso wie bei der Auftragserfassung im Großhandel. Der Prozess auf dem Papier ist kurz, der echte ist lang, und der Unterschied ist Nacharbeit.

## Kurz gesagt

1. **Den echten Prozess finden.** Gespräche für das Warum, Process Mining für das Was.
2. **Durchlaufzeit gegen Bearbeitungszeit messen.** Das Warten ist der Prozess.
3. **Ein Prozess, eine verantwortliche Person.** Betriebsrat und Datenschutz früh einbinden.
4. **Jeden Schritt einordnen.** Streichen, Regel, Agent, Mensch, in genau dieser Reihenfolge.
5. **Baseline vor dem Bau.** Die Kennzahl an die Wand schreiben.
6. **Einmal bauen, überall ausrollen, erneut messen.**

## Zum Weiterlesen

- **[Warum man die Rolle des Forward Deployed Engineers jetzt verstehen muss](/de/blog/warum-die-fde-rolle-jetzt-zaehlt/).** Mein Beitrag dazu, was die Rolle ausmacht.
