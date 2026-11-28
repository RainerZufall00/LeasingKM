# Changelog

## 1.0.1 – 2026-11-28

- The prefilled monthly tolerance now uses the total contract mileage instead of the yearly mileage, because the tolerance covers the whole contract. Example: 2,500 km over 3 years at 25,000 km/year is 3.33 %, not 10 %. A monthly tolerance you entered yourself is not changed.

## 1.0.0 – 2026-11-28

First release.

- Overview with rings for elapsed term and used mileage, deviation from today's target, remaining budget per month and remaining term.
- Forecast for the end of the contract with excess or unused kilometres beyond the tolerance and the resulting charge or refund.
- Months view with one tile per contract month, coloured by that month's distance against the monthly target. Select a tile for the month's values and the overall status at month end.
- Configurable tolerance, monthly tolerance (prefilled from tolerance ÷ total contract mileage), price per excess km and price per unused km.
- Monthly values from Home Assistant long-term statistics. Months without data are estimated and shown hatched.
- Visual editor, English and German, light and dark theme.
