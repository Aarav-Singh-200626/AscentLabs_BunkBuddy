This repository contains the task BunkBuddy as part of my internship at Ascent Labs.

# Bunk Buddy

**The best bunking assistant, since 2026.**

Bunk Buddy is an attendance calculator for students. Enter how many classes have been held and how many you attended, and it instantly tells you your attendance percentage and what to do next: how many classes you can safely bunk, or how many you must attend in a row to get back to the minimum.

**Live site:** https://aarav-singh-200626.github.io/AscentLabs_BunkBuddy/

![Bunk Buddy screenshot](screenshot.png)

On Phone
![Bunk Buddy screenshot](screenshot2.png)

## Features

- **Instant results:** updates as you type, no button needed
- **Current attendance percentage**, shown to two decimal places
- **Above the minimum:** how many classes you can still bunk and stay at or above it
- **Below the minimum:** how many classes you must attend in a row to get back to it
- **Exactly at the minimum:** tells you not to bunk any
- **Custom minimum attendance** (1–99%), 75% by default
- **Optional semester total:** checks whether you can still recover before the semester ends, and caps bunks at the classes remaining
- **Input validation** with clear messages for:
  - empty boxes
  - negative numbers and decimals
  - attended classes greater than classes held
  - a semester total smaller than classes held
- **Responsive layout:** two panels side by side on laptops, stacked on phones

## How to run

**Option 1: use the live site**
Open the link above in any browser, on a laptop or phone.

**Option 2: run it locally**
1. Clone or download this repository:
   ```
   git clone https://github.com/Aarav-Singh-200626/AscentLabs_BunkBuddy.git
   ```
2. Open `index.html` in any modern browser.

No installation, build step or internet connection is needed.

## Sample output

| Minimum | Held | Attended | Semester | Result |
|---|---|---|---|---|
| 75% | 40 | 30 | – | 75.00%, exactly at 75%. Don't bunk any. |
| 75% | 40 | 20 | – | 50.00%, attend 40 classes in a row to get to 75% |
| 75% | 10 | 10 | – | 100.00%, bunk 3 classes and stay at or above 75% |
| 75% | 4 | 3 | – | 75.00%, exactly at 75%. Don't bunk any. |
| 75% | 40 | 20 | 50 | Cannot recover: need 40 classes, only 10 left |
| 75% | 40 | 28 | 50 | Can recover: attend 8 classes in a row |

## How it works

With **x** = classes attended, **y** = classes held and **p** = minimum percentage:

- **Below the minimum** (100x < p·y): classes to attend in a row = ⌈(p·y − 100x) / (100 − p)⌉
- **Above the minimum** (100x > p·y): classes you can bunk = ⌊(100x − p·y) / p⌋
- **Exactly at the minimum:** 0

The comparison uses `100x` and `p·y` instead of dividing, so there are no rounding errors at the boundary.

With a semester total **z**, the classes remaining are z − y. If the classes needed are more than the classes remaining, recovery isn't possible this semester. Bunks are capped at the classes remaining.

## Code structure

| File | Purpose |
|---|---|
| `index.html` | Page structure: inputs, result area, header and footer |
| `styles.css` | Layout, colours and the phone layout (`@media`) |
| `scripts.js` | Validation, calculation and display |

`scripts.js` is split into three functions:
- `validate_total()` checks the inputs and returns an error message, or an empty string if they're valid
- `calculate_total()` does the maths only, with no DOM access, and returns the result text
- `check_total()` runs on every input, calls the other two, and updates the page

## Built with

HTML, CSS and JavaScript.

## Disclaimer

Results are estimates. Always check your official attendance on your college's portal.

---

