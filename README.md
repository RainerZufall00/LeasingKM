# Leasing KM Card

A Home Assistant dashboard card that shows whether your leased car is on track with its mileage allowance. The card itself is available in English and German and follows the language set in Home Assistant.

![Screenshot](docs/screenshot.png)

## Features

- **Overview:** two rings show how much of the lease term and of the contract mileage you have used. Below them: deviation from today's target, remaining budget per month, and a forecast for the end of the contract with the expected charge or refund.
- **Months:** one tile per contract month, one row per contract year. Each tile compares the distance driven in that month with the monthly target. Select a tile to see the month's values and the overall status at month end.
- **Overall status** (top right and in the overview): green means on or below target, orange means above target but within your tolerance, red means more than the tolerance above target.
- Visual editor, light and dark theme.

## Installation

### HACS

1. Open HACS, then the menu in the top right corner, then **Custom repositories**.
2. Add `https://github.com/RainerZufall00/LeasingKM` with type **Dashboard**.
3. Install "Leasing KM Card" and reload your browser.

### Manual

Copy `dist/leasing-km-card.js` to `config/www/` and add `/local/leasing-km-card.js` as a JavaScript module under *Settings → Dashboards → Resources*.

## Configuration

Everything can be set in the visual editor. In YAML:

```yaml
type: custom:leasing-km-card
entity: sensor.car_odometer
name: Leasing
start_date: "2025-03-01"
end_date: "2028-02-29"
km_per_year: 15000
start_km: 12
tolerance: 2500
month_tolerance_percent: 10   # optional, see below
price_extra_km: 0.08
price_less_km: 0.05
default_view: overview        # or: months
```

| Option | Required | Description |
|---|---|---|
| `entity` | yes | Sensor with the car's current odometer reading |
| `start_date` / `end_date` | yes | Lease start and end (`YYYY-MM-DD`, end date inclusive) |
| `km_per_year` | yes | Contract mileage per year |
| `start_km` | no | Odometer reading at handover. Use `0` if your sensor counts from the start of the lease. Default `0` |
| `tolerance` | no | Tolerance in km from your contract. Default `0` |
| `month_tolerance_percent` | no | Monthly tolerance in % for the month tiles. Default: tolerance ÷ total contract mileage, e.g. 2,500 km over 3 years at 25,000 km/year = 2,500 ÷ 75,000 = 3.33 % |
| `price_extra_km` | no | Price per excess km |
| `price_less_km` | no | Price per unused km |
| `name`, `icon` | no | Card title and icon |
| `default_view` | no | `overview` or `months` |

## How it calculates

- **Target today** = mileage per month × elapsed contract months. The current month counts pro rata by days.
- **Tolerance:** covers the whole contract, not each year. It applies in full from the first day and in both directions. Only distance beyond it is charged as excess or refunded as unused kilometres. Whether you have a tolerance, and how much, is set by your lease contract, not by law. 2,500 km is common, but some contracts have more, less or none.
- **Forecast** = average distance per month so far × contract months.
- **Month tiles:** green if the month's distance is at or below the monthly target, orange if it is above but within the monthly tolerance, red if it is above the monthly tolerance. In the editor, the monthly tolerance is prefilled with your tolerance as a share of the total contract mileage and follows changes to tolerance, mileage and dates until you enter your own value. Clear the field to go back to the calculated value.
- **Monthly values** come from Home Assistant's long-term statistics. The odometer entity therefore needs a `state_class` (for example `total_increasing` or `measurement`). If it has none, add one in `configuration.yaml`:

  ```yaml
  homeassistant:
    customize:
      sensor.car_odometer:
        state_class: total_increasing
  ```

  Months without data, for example before the integration was set up, are estimated linearly between the start reading and the first known value and are shown hatched.

## Development

Open `dev/index.html` in a browser. It simulates Home Assistant with sample data and shows both views in light and dark theme, in German and English.

### Releasing

1. Set `CARD_VERSION` in `dist/leasing-km-card.js` to the new version and add a section for it to `CHANGELOG.md`.
2. Merge to `main`.
3. Push a tag `vX.Y.Z`, or run the **Release** workflow under *Actions* with the version number.

The workflow checks that the version matches the card and the changelog, then creates the GitHub release with `leasing-km-card.js` attached. HACS offers the new version as an update.

## License

MIT
