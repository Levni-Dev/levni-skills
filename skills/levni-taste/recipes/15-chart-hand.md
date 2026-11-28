---
name: chart-hand
use: Bar chart for an article, in the house line
format: canvas default 1200 x 673, .webp
family: Riso line art (data)
moves: no
expect: 
---

# 15 Hand-drawn chart

![Hand-drawn chart](img/chart-hand.webp)

## Intent

A headline in `type`, a label saying the data is a sample, and `bars` with one highlighted bar and its values.
The numbers are placeholders: replace them with the numbers you were given.

## Scene

Saved as [`scenes/chart-hand.json`](scenes/chart-hand.json).

```json
{ "seed": 7, "background": "paper", "elements": [
  { "type": "label", "text": "Sample data / replace with yours", "x": 80, "y": 90, "size": 18, "color": "blue" },
  { "type": "type", "text": "Signups by month", "x": 80, "y": 130, "size": 56, "font": "grotesk", "weight": 700, "color": "#14181F" },
  { "type": "bars", "x": 80, "y": 250, "w": 1040, "h": 340, "values": [20, 35, 30, 48, 62, 90], "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], "highlight": 5, "showValues": true, "gap": 0.35 }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `values` | the numbers (never invented ones) |
| `labels` | one per value |
| `highlight` | index painted `coral`; the rest are `tone` |
| `showValues` | print the numbers on the bars |
| `gap` | 0..0.9 space between bars |
| `h`, `w` | the plot box |

## Pitfalls

1. Never ship the sample data: the label line is there to make that hard to forget.
2. A chart is for illustration; readers who must read exact values need a real chart.
3. `highlight` takes an index, not a value.

## Check

Render with `levni render recipes/scenes/chart-hand.json out.webp`. Clean. Expected notes: none.
