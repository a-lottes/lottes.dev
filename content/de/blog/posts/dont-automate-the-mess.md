---
title: "Don't automate the mess"
description: "Wer einen ungeklärten Prozess mit KI automatisiert, bekommt ein schnelleres Durcheinander. Ein Vorgehen in sechs Schritten, vom echten Prozess bis zur Baseline, und drei Beispiele: Rabattfreigabe, 8D-Reklamation, Auftragserfassung."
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
Ein Automobilzulieferer bekommt eine Reklamation von einem Autohersteller. Fünf Werke bearbeiten solche Fälle nach demselben Standard. Rekonstruiert man aus den Systemen, was dort wirklich passiert, findet man fünf Wege. Das eine Werk braucht neun Schritte, das andere sechzehn. Dazwischen liegen Nachfass-Mails, eine Excel-Liste und eine Zweitprüfung im Stammwerk.

Der Auftrag lautet, diesen Prozess mit KI-Agenten zu beschleunigen. Was würde man bauen? Automatisiert man die fünf Wege so, wie sie sind, bekommt man fünf Automatisierungen. Jede davon macht das Durcheinander nur schneller.

KI scheitert selten an der Technik. Sie scheitert an Prozessen, die niemand vollständig kennt. Wie man diese Prozesse kennenlernt und was danach kommt, zeige ich hier in sechs Schritten und an drei Beispielen.

## Den echten Prozess finden

Bevor irgendetwas gebaut wird, braucht es den Prozess, wie er wirklich läuft. Dafür gibt es zwei Quellen, und man braucht beide.

Die erste Quelle sind die Menschen. Zehn bis zwanzig Gespräche reichen meist, aber vor Ort und am Arbeitsplatz. Im Besprechungsraum erzählt man den Prozess, wie er gedacht ist. Am Schreibtisch zeigt jemand die Excel-Liste, die er seit Jahren pflegt. Man sieht den Workaround und die ungeschriebene Schwelle, ab der eine Kollegin lieber noch einmal nachfragt. Man erfährt, wer wirklich entscheidet und was nur Formsache ist. Die Gespräche liefern das *Warum*.

Die zweite Quelle sind die Systeme. Hier setze ich Agenten für das Process Mining ein, und zwar an zwei Stellen. Die erste sind die Kernsysteme, also SAP, Salesforce, Dynamics oder ServiceNow. Dort liegt jeder Fall mit jedem Zeitstempel und jeder Übergabe. Daraus ergeben sich Durchlaufzeit, Volumen je Schritt, Fehlerquote und Anteil der Ausnahmen. Die zweite Stelle ist alles andere: SharePoint, Teams, Outlook, Confluence, Excel und Slack. Dort leben die Freigabe-Mails, die im Chat geklärten Ausnahmen und die Arbeitsanweisungen. Das Mining liefert das *Was*, mit dem ganzen Volumen. Ein Gedächtnis hat es nicht.

Erst beides zusammen ergibt den echten Prozess. Jeder Schritt hat dann ein Volumen, eine Wartezeit und eine verantwortliche Stelle. Das Mining läuft dabei auf Ebene des Prozesses, nicht auf Ebene einzelner Personen. Es geht darum, wo die Arbeit hängt, nicht darum, wer langsam ist.

## Messen, wo die Zeit hingeht

Aus den Daten lässt sich eine Zahl ablesen, die fast jeden überrascht. Man vergleicht die Durchlaufzeit eines Falls mit der Zeit, in der wirklich jemand daran arbeitet. Die eigentliche Arbeit dauert oft nur Minuten. Der Rest ist Warten auf eine Antwort, eine Freigabe oder ein Teil.

Das Warten ist der Prozess. Ein Agent, der die Minuten noch kürzer macht, ändert an den Tagen davor wenig.

## Eine Person, der der Prozess gehört

Der dritte Schritt hat nichts mit KI zu tun. Oft ist er der wichtigste. Ein Prozess braucht eine Person, die ihn über alle Bereiche hinweg verantwortet. Ohne sie verhandelt jede Abteilung ihren Teil einzeln, und am Ende wird wieder jeder Weg für sich automatisiert.

In denselben Schritt gehören Betriebsrat und Datenschutz. Wer sie früh einbindet, erklärt das Mining, bevor es Gerüchte darüber gibt. Wer sie spät einbindet, erklärt es danach.

## Jeden Schritt einordnen

Liegt der echte Prozess auf dem Tisch, geht man ihn Schritt für Schritt durch. Jeder Schritt landet in genau einer von vier Kategorien. Die Reihenfolge ist dabei die Methode.

<figure>
  <img src="/img/blog/vier-toepfe-de.svg" alt="Drei Fragen ordnen jeden Schritt in eine von vier Kategorien: streichen, Regel, Agent oder Mensch" width="760" height="500" loading="lazy">
  <figcaption>Die vier Kategorien in ihrer Reihenfolge. Erst streichen, dann Regeln, dann Agenten. Was übrig bleibt, entscheidet ein Mensch.</figcaption>
</figure>

**Streichen.** Viele Schritte gleichen nur einen anderen, unzuverlässigen Schritt aus. Nacharbeit gehört dazu, doppelte Prüfungen auch. Solche Schritte entfallen ersatzlos. Sie werden gestrichen, nicht automatisiert.

**Regel.** Was fester Logik folgt und kein Ermessen braucht, wird klassisch gebaut. Eine Verfügbarkeitsprüfung braucht kein Sprachmodell.

**Agent.** Was übrig bleibt und vorbereitet werden kann, bekommt ein Agent. Er liest, sucht, rechnet und stellt zusammen. Dann stoppt er.

**Mensch.** Freigeben, verhandeln und unterschreiben bleibt beim Menschen. Hier wird Verantwortung übernommen, und die lässt sich nicht delegieren.

Wer beim Modell anfängt, sucht Aufgaben für das Modell. Wer beim Streichen anfängt, merkt oft, dass ein guter Teil der Arbeit gar keine Intelligenz braucht. Sie braucht nur weniger Schritte.

::: callout Hinweis
Die drei Beispiele sind Szenarien, wie ich sie aus Projekten kenne. Unternehmen, Namen und Zahlen sind Beispielwerte. Im echten Projekt werden die Kennzahlen vor dem Bau als Baseline gemessen.
:::

## Beispiel 1: Rabattfreigabe im B2B-Vertrieb

Ein Industrieunternehmen verkauft direkt an andere Unternehmen. Will der Vertrieb einen Sonderrabatt geben, läuft die Anfrage durch Pricing, Controlling, Recht und Kreditmanagement. Das Ereignisprotokoll zeigt zwanzig Schritte von der Anfrage bis zur Unterschrift. Auffällig sind die Schleifen. Ein Angebot geht mehrfach zwischen Vertrieb und Pricing-Team hin und her.

| Kategorie | Schritte |
|---|---|
| Streichen (8) | Rückfrage Innendienst, Angebot neu aufbauen, zurück an den Vertrieb, zweimal erneut einreichen, zweite Runde im Pricing-Team, zweite Freigabe, zweiter Versand |
| Regel (4) | Einreichen, Zuweisung an das Pricing-Team, Versenden, neues Angebot erzeugen |
| Agent (5) | Angebot erstellen, Konditionen prüfen, Controlling, Recht, Bonität |
| Mensch (3) | Freigeben, verhandeln, unterschreiben |

Acht von zwanzig Schritten fallen weg. Die Agenten bereiten jede Prüfung vor. Ein Mensch gibt frei, verhandelt und unterschreibt.

Wie das im Alltag aussieht, zeigt eine einzelne Anfrage. Ein Verkäufer will 22 Prozent Rabatt auf ein Dreijahresangebot geben. Die Richtlinie erlaubt 15 Prozent. Der Agent stellt Preisrichtlinie, Preisuntergrenze und neun Vergleichsfälle zusammen. Er sieht, dass vergleichbare Kunden im Mittel 18 Prozent bekommen haben. Er sieht auch, dass dieser Kunde seine Rechnungen fast immer pünktlich zahlt.

Dann wartet er nicht, bis jemand ins CRM schaut. Er meldet sich im Freigabekanal in Slack, wo die Pricing-Leiterin ohnehin arbeitet. Die Nachricht enthält alle Fakten, eine Freigabevorlage und drei Knöpfe: wie beantragt freigeben, mit Auflagen freigeben, zurückstellen. Sie entscheidet sich für 18 Prozent und ein kürzeres Zahlungsziel. Der Agent erstellt das Angebot neu und markiert die Änderungen.

Der Agent stoppt. Ein Mensch entscheidet. Im Szenario steigt der Anteil der Freigaben innerhalb der Richtlinie von 12 auf 68 Prozent. Ein Angebot liegt 6 statt 23 Tage.

## Beispiel 2: 8D-Reklamationen beim Automobilzulieferer

Damit zurück zum Zulieferer vom Anfang. Er baut Fahrwerks- und Antriebskomponenten in zwölf Werken und sechs Ländern. Reklamationen der Autohersteller laufen über den 8D-Prozess. Das ist ein Standard in acht Disziplinen, mit festen Fristen und viel Aufmerksamkeit beim Kunden. Die Fristen werden gerissen, die Berichte entstehen aus Excel und E-Mail.

Zwei Dinge machen das Projekt möglich. Das erste ist ein Sponsor mit Durchgriff. Die Qualitätsleitung des Konzerns stellt das Team in jedem Werk selbst vor. Das zweite ist ein gemeinsamer Systemstand. Die erste Welle umfasst fünf Werke auf SAP S/4HANA. Eine Integration wird einmal gebaut und in jedes Werk ausgerollt.

Was man in jedem Werk zuerst hört, ist derselbe Satz: „Bei uns ist das anders.“ Die Daten geben dem recht. Werk 03 erledigt alles in SAP QM und kommt mit neun Schritten aus. Werk 08 pflegt jede Reklamation doppelt, im alten CAQ-System und in SAP. Es fasst zweimal nach und braucht sechzehn Schritte. Dazwischen liegen Übersetzungen, Sammelpostfächer und Zweitprüfungen im Stammwerk.

Statt fünf Varianten zu automatisieren, wird der Prozess einmal definiert. Er hat sieben Schritte:

1. Reklamation erfassen und zuordnen (Agent)
2. Sofortmaßnahme vorbereiten (Agent)
3. Sofortmaßnahme freigeben (Mensch)
4. Ursachenanalyse vorbereiten (Agent)
5. Ursache und Maßnahme bestätigen (Mensch)
6. 8D-Bericht erstellen (Agent)
7. Bericht freigeben und senden (Mensch)

Die Agenten lesen und schreiben direkt in SAP QM: Charge, Bestand, Prüfdaten, Maßnahmen. Sie ziehen ähnliche alte 8D-Berichte und Hinweise aus der FMEA heran. Die Freigabestufen bleiben dieselben, die Verantwortung auch. Der Audit-Trail nach IATF 16949 ist lückenlos.

Im Stammwerk wird aus siebzehn Schritten mit sechs Beteiligten ein Prozess mit sieben Schritten. Von sechs Schleifen bleibt eine. Die Beispielwerte dazu:

| Kennzahl | Vorher | Nachher |
|---|---|---|
| Zeit bis zur Sofortmaßnahme | 3,5 Tage | 18 Stunden |
| 8D fristgerecht | 41 % | 92 % |
| Aufwand je Reklamation | 16 Stunden | 5 Stunden |

## Beispiel 3: Auftragserfassung im Mittelstand

Das dritte Beispiel ist kleiner und zeigt, dass die Methode auch nach unten funktioniert. Ein technischer Großhändler macht rund 180 Millionen Euro Umsatz und hat etwa 3.000 aktive Geschäftskunden. Jeder bestellt anders: per PDF, Mail, Excel, EDI oder Webshop. Angestoßen hat das Projekt der COO.

Das Prozesshandbuch beschreibt die Auftragserfassung in sechs Schritten. Eingang, erfassen, prüfen, bestätigen, liefern, fakturieren. Das Ereignisprotokoll zeigt vierzehn. Bei 40 Prozent der Aufträge muss jemand beim Kunden nachfassen. Bei 18 Prozent widerspricht der Kunde der Auftragsbestätigung, und sie wird korrigiert und neu verschickt. Die Differenz zwischen sechs und vierzehn ist reine Nacharbeit und Abstimmung.

| Kategorie | Schritte |
|---|---|
| Streichen (4) | Nachfassen, neu erfassen, Auftragsbestätigung korrigieren, erneut senden |
| Regel (4) | Verfügbarkeit prüfen, Auftragsbestätigung, Lieferung, Rechnung |
| Agent (4) | Bestellung lesen, Rückfrage beim Kunden, Auftrag vorerfassen, Liefertermin abstimmen |
| Mensch (2) | Sonderpreis entscheiden, Kundengespräch führen |

Danach läuft der Standard durch. Ein Agent liest die Bestellung, egal in welchem Format, und erfasst Kunde, Artikel und Preis. Regeln prüfen die Verfügbarkeit in SAP, versenden die Bestätigung, das Lieferavis und die Rechnung. Im Szenario laufen so 62 Prozent der Aufträge ohne einen einzigen Handgriff durch.

Der Rest sind Ausnahmen: ein unklarer Artikel, eine Preisabweichung, ein Engpass, ein Widerspruch zur Bestätigung. Jede Ausnahme kommt vorbereitet beim Innendienst an, mit Kundenhistorie, Konditionen und Alternativterminen. Entschieden wird in Minuten statt Tagen.

| Kennzahl | Vorher | Nachher |
|---|---|---|
| Bestellung bis Auftragsbestätigung | 1,5 Tage | 3 Stunden |
| Rückfragen beim Kunden | 40 % | 12 % |
| Korrekturen der Auftragsbestätigung | 18 % | 4 % |
| Erfassung je Auftrag | 9 Minuten | 2 Minuten |

Bei rund 600 Aufträgen am Tag sind das etwa 70 Stunden Erfassung weniger, jeden Tag. Rund neun Vollzeitkräfte wechseln vom Abtippen in die Kundenberatung.

## Baseline vor dem Bau

Alle Zahlen oben haben ein Vorher. Das ist kein Zufall, sondern der fünfte Schritt. Bevor gebaut wird, wird gemessen, und die Kennzahl kommt an die Wand. Richtlinie, Freigaben und Audit-Trail bleiben dabei gleich. Nur so lässt sich später sagen, was die Agenten verändert haben und was nicht.

Der sechste Schritt folgt daraus. Einmal bauen, überall ausrollen, erneut messen. Zwölf Monate später ist die zweite Messung der einzige Beweis, dass es gewirkt hat.

## Drei Fähigkeiten in einem Team

Jedes der drei Beispiele brauchte drei Fähigkeiten zugleich. Die erste ist Wissen über Prozess und Branche. Jemand muss Vertrieb, Qualität oder Innendienst so gut verstehen, dass er weiß, welcher Schritt Formsache ist und wer wirklich entscheidet.

Die zweite ist Engineering. Die Agenten laufen nicht neben den Kernsystemen, sondern darin. Dazu gehören Schnittstellen zu SAP, Salesforce, Dynamics oder ServiceNow, Berechtigungen und ein Rollback, wenn etwas schiefgeht.

Die dritte ist KI-Engineering. Jemand muss wissen, wofür man einem Modell trauen kann, und das mit Evaluierungen belegen. Die Plattform darunter sollte vom Modell unabhängig sein, und alles muss im Sinne des EU AI Act nachvollziehbar dokumentiert sein.

Kaum eine Person vereint alle drei. Deshalb ist Forward Deployed Engineering für mich Teamarbeit: drei Profile in einem Team, direkt im Prozess des Kunden.

## Selbst einordnen

Zum Schluss fünf Schritte aus einer Rechnungsprüfung. In welche Kategorie gehören sie? Die Auflösung steckt hinter jedem Schritt.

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

**Regel.** Ein Abgleich von drei Belegen folgt fester Logik und Toleranzen.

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

**Agent, dann Mensch.** Der Agent bereitet vor und stoppt. Abgeschickt wird die Mail von einem Menschen.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Eine Abweichung über der Toleranz akzeptieren oder zurückweisen.</summary>
<div class="accordion__body">

**Mensch.** Hier wird entschieden, und jemand muss es verantworten.

</div>
</details>
</div>

## Kurz gesagt

1. **Den echten Prozess finden.** Gespräche für das Warum, Agenten auf den Kernsystemen und allem anderen für das Was.
2. **Durchlaufzeit gegen Bearbeitungszeit messen.** Das Warten ist der Prozess. Die eigentliche Arbeit dauert Minuten.
3. **Ein Prozess, eine verantwortliche Person.** Betriebsrat und Datenschutz früh einbinden. Nichts an diesem Schritt ist KI.
4. **Jeden Schritt einordnen.** Streichen, Regel, Agent, Mensch, in genau dieser Reihenfolge.
5. **Baseline vor dem Bau.** Die Kennzahl an die Wand schreiben.
6. **Einmal bauen, überall ausrollen, erneut messen.**

## Zum Weiterlesen

- **[Warum man die Rolle des Forward Deployed Engineers jetzt verstehen muss](/de/blog/warum-die-fde-rolle-jetzt-zaehlt/).** Mein Beitrag dazu, was die Rolle ausmacht.
