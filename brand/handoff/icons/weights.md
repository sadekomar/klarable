# Icon ink coverage (R14)

Measured with PIL on 1x rasters rendered by cairosvg (`build/weights.py`). Coverage = summed alpha / pixel count. Δ = against the mean of all 16 icons at that size. Target: within ±15% at 16 and 24 px (20 px reported, ~ marks a miss).

| icon | 16 px | Δ16 | 20 px | Δ20 | 24 px | Δ24 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| checklist | 35.9% | +12% | 29.1% | +5% | 24.4% | +6% |
| crew | 30.0% | -6% | 29.1% | +5% | 21.7% | -6% |
| daily-report | 34.7% | +9% | 29.7% | +7% | 25.1% | +9% |
| day | 35.5% | +11% | 28.7% | +4% | 23.4% | +2% |
| delivery | 30.2% | -5% | 30.6% | +11% | 24.6% | +7% |
| issue | 32.4% | +1% | 27.6% | -0% | 21.6% | -6% |
| location | 29.2% | -9% | 23.6% | -15% | 19.8% | -14% |
| materials | 34.0% | +6% | 27.1% | -2% | 24.4% | +6% |
| offline | 27.2% | -15% | 21.8% | -21% ~ | 21.2% | -8% |
| photo | 35.5% | +11% | 29.9% | +8% | 24.6% | +7% |
| send | 29.7% | -7% | 29.1% | +5% | 23.1% | +1% |
| sign-off | 28.8% | -10% | 24.8% | -10% | 20.0% | -13% |
| site | 30.3% | -5% | 26.7% | -3% | 22.0% | -4% |
| time | 34.0% | +6% | 29.2% | +6% | 22.8% | -1% |
| weather | 27.6% | -14% | 26.0% | -6% | 24.2% | +5% |
| works | 36.2% | +13% | 29.7% | +7% | 24.7% | +7% |
| **mean** | 31.9% | -15…+13% | 27.7% | -21…+11% | 23.0% | -14…+9% |

Outside ±15% at 16 or 24 px: **0**.
