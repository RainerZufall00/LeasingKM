# Leasing KM Card

Eine Dashboard-Karte für Home Assistant, die zeigt, ob dein Leasingauto im Kilometerplan liegt.
*English below.*

![Screenshot](docs/screenshot.png)

## Funktionen

- **Übersicht:** Zwei Ringe zeigen, wie viel der Laufzeit und wie viele der Vertragskilometer verbraucht sind. Dazu kommen die Abweichung vom Soll, das Restbudget pro Monat und eine Hochrechnung bis Vertragsende mit voraussichtlicher Nachzahlung oder Erstattung.
- **Monate:** Jeder Vertragsmonat ist eine Kachel, eine Zeile pro Vertragsjahr. Die Farbe vergleicht die in diesem Monat gefahrenen km mit dem Monats-Soll: grün auf oder unter Soll, orange bis 20 % darüber, rot mehr als 20 % darüber. Ein Klick auf eine Kachel zeigt die Monatswerte und den Gesamtstand am Monatsende.
- **Gesamtstatus** (oben rechts und in der Übersicht): Grün heißt insgesamt auf oder unter dem Soll. Orange heißt über dem Soll, aber innerhalb der Toleranz. Rot heißt mehr als die Toleranz über dem Soll.
- Visueller Editor, Deutsch und Englisch, helles und dunkles Theme.

## Installation über HACS

1. HACS → Menü oben rechts → **Benutzerdefinierte Repositories**
2. URL `https://github.com/RainerZufall00/LeasingKM` eintragen, Typ **Dashboard**
3. „Leasing KM Card“ installieren und den Browser neu laden

Manuell: `dist/leasing-km-card.js` nach `config/www/` kopieren und unter *Einstellungen → Dashboards → Ressourcen* als `/local/leasing-km-card.js` (JavaScript-Modul) eintragen.

## Konfiguration

Die Karte lässt sich komplett im visuellen Editor einrichten. In YAML:

```yaml
type: custom:leasing-km-card
entity: sensor.auto_kilometerstand
name: Leasing
start_date: "2025-03-01"
end_date: "2028-02-29"
km_per_year: 15000
start_km: 12
tolerance: 2500
price_extra_km: 0.08
price_less_km: 0.05
default_view: overview   # oder: months
```

| Option | Pflicht | Beschreibung |
|---|---|---|
| `entity` | ja | Sensor mit dem aktuellen Kilometerstand |
| `start_date` / `end_date` | ja | Leasingbeginn und -ende (`JJJJ-MM-TT`, Ende inklusive) |
| `km_per_year` | ja | Vertragliche Fahrleistung pro Jahr |
| `start_km` | nein | Kilometerstand bei Übernahme (Standard 0) |
| `tolerance` | nein | Toleranz in km laut Vertrag (Standard 0) |
| `price_extra_km` | nein | Preis pro Mehrkilometer |
| `price_less_km` | nein | Preis pro Minderkilometer |
| `name`, `icon` | nein | Titel und Symbol der Karte |
| `default_view` | nein | `overview` oder `months` |

## Wie gerechnet wird

- **Soll heute** = Fahrleistung pro Monat × vergangene Vertragsmonate (der laufende Monat anteilig nach Tagen).
- **Toleranz:** Die Toleranz gilt von Anfang an in voller Höhe und in beide Richtungen. Erst was darüber hinausgeht, wird als Mehr- oder Minderkilometer abgerechnet. Ob und wie viel Toleranz du hast, steht in deinem Leasingvertrag. Eine gesetzliche Vorgabe gibt es nicht. Üblich sind 2.500 km, manche Verträge haben mehr, weniger oder gar keine.
- **Hochrechnung** = bisheriger Durchschnitt pro Monat × Vertragsmonate.
- **Monatswerte** kommen aus der Langzeitstatistik von Home Assistant. Dafür braucht die Entität eine `state_class` (z. B. `total_increasing` oder `measurement`). Monate, für die keine Daten vorliegen (etwa vor dem Einrichten der Integration), werden linear zwischen Start-km und dem ersten bekannten Wert geschätzt und schraffiert dargestellt.

## Entwicklung

`dev/index.html` im Browser öffnen. Die Seite simuliert Home Assistant mit Beispieldaten und zeigt beide Ansichten in hell und dunkel.

---

## English

A Home Assistant dashboard card that shows whether your leased car is on track with its mileage allowance.

- **Overview:** rings for elapsed term and used mileage, deviation from target, budget per month and a forecast for the end of the contract, including the expected charge or refund.
- **Months:** one tile per contract month, one row per contract year. Each tile compares that month's distance with the monthly target: green at or below, orange up to 20 % above, red more than 20 % above. Select a tile to see the month's values and the overall status at month end.
- **Overall status:** green means on or below target, orange means above target but within your tolerance, red means more than the tolerance above target.

Install through HACS as a custom repository of type **Dashboard**, then add the card with the visual editor or with the YAML above. The tolerance applies in full from the start and in both directions. Monthly values come from Home Assistant's long-term statistics, so the odometer entity needs a `state_class`. Months without data are estimated and shown hatched.

License: MIT
