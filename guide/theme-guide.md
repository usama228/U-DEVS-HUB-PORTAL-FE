# Theme Guide: U-DEVS-HUB-PORTAL-FE

How the global theme works in this repo, which file controls what, and how to apply the UDevs Hub design (slide 1, Brand, and slide 2, Components).

All paths are relative to `src/assets/scss/` unless they start with `src/`.

---

## Step 0: One-time setup (do this first)

Right now the app loads the precompiled `src/assets/css/style.css`, so editing any `.scss` file changes nothing on screen. Switch the app to build from SCSS:

1. Run `npm install`.
2. In `layout/sidebar/_mega-menu.scss`, add the missing `px` unit in **two** places. Without this fix, the SCSS doesn't compile.
   - line 70: `calc(45vw + 3)` → `calc(45vw + 3px)`
   - line 83: `calc(30vw + 3)` → `calc(30vw + 3px)`
3. In `vite.config.js`, add the `css.preprocessorOptions.scss` block (`api: 'modern-compiler'`, `quietDeps: true`, `silenceDeprecations: [...]`). This hides the long list of Sass deprecation warnings that come from the template and Bootstrap code. They are only warnings, and the CSS still compiles.
4. In `src/App.jsx`, remove the `bootstrap-select.min.css` import (that file isn't in the repo, and the app doesn't use it), then replace

   ```js
   import "./assets/css/style.css";
   ```

   with

   ```js
   import "./assets/scss/main.scss";
   ```

5. Run `npm run dev`. The app should look the same as before. Then start editing.

### How the styles are built

```
src/assets/scss/main.scss  imports, in this order:
├── abstracts/_bs-custom.scss   ← brand colours, fonts, radius, Bootstrap overrides
├── abstracts/_variable.scss    ← extra colours, radius helpers, dark-mode colours
├── vendor/bootstrap/scss       ← Bootstrap 5, built with the variables above
├── base/                       ← body, fonts, helpers, reset
├── layout/                     ← header, sidebar, footer, theme switches, dark mode
├── components/                 ← cards, buttons, badges, forms, tables
└── pages/                      ← per-page styles
```

Change a variable in `abstracts/` and every component built from it updates.

---

## Part 1: Which file to edit for what

### Global variables (change these first, and most of the app follows)

**File: `abstracts/_bs-custom.scss`**

| Line | Variable | Now | Controls |
|---|---|---|---|
| 8, 181-184 | `$border-radius` (+ `-sm`, `-lg`, `-pill`) | `0.625rem` (10px) | Bootstrap buttons and inputs. **Edit lines 181-184**, because the later definition wins. |
| 10 | `$body-bg` | `#E6EBEE` | Page background |
| 11 | `$body-color` | `#A098AE` | Default body text |
| 12 | `$headings-color` | `#303972` | h1–h6. Line 171 is `!default`, so it's ignored. |
| 14 | `$main-color` | `#303972` | Card titles and template text |
| 15 | `$bg-color` | `#ffffff` | Card background |
| 16 | `$body-text` | `#A098AE` | Template muted text |
| 17-18 | `$border-light`, `$border-main-color` | `#D5DFE7`, `#dddddd` | Borders |
| 21 | `$font-family-base` | `'Poppins'` | Already correct |
| 22 | `$headings-font-weight` | `600` | Heading weight |
| 25-33 | `$font-size-base`, `$h1-font-size` … `$h6-font-size` | 14px; 36/30/24/18/16/15px | Type scale |
| 105-112 | `$primary`, `$secondary`, `$success`, `$info`, `$warning`, `$danger`, `$light`, `$dark` | purple, orange… | **The brand colours.** Generates `.btn-primary`, `.bg-primary`, `.text-primary`, badges, alerts and every `--primary` / `--rgba-primary-*` CSS variable. |
| 115-143 | `:root { --primary … }` | auto | CSS variables. Add new tokens here. |
| 170 | `$border-color` | `#EEEEEE` | Bootstrap borders (tables, inputs, hr) |
| 193-196 | `$input-padding-x/y` | | Input size |

**File: `abstracts/_variable.scss`**

| Line | Variable | Controls |
|---|---|---|
| 5 | `$border` | Template borders, including the input border |
| 6 | `$shadow` | Card and box shadow |
| 105-120 | `$color_pallate_*` | Colour options in the theme switcher panel |
| 123-125 | `$radius-sm`, `$radius`, `$radius-lg` | Template radius. **`.card` uses `$radius`.** |

### Components

| To change | File |
|---|---|
| Cards (`.card`, `.card-header`, `.card-body`, `.card-title`) | `components/ui/_ui-card.scss` |
| Buttons (`.btn`, `.btn-primary`, `.btn-outline-primary`) | `components/ui/_ui-button.scss` |
| Badges / status chips (`.badge-*`) | `components/ui/_ui-badge.scss` |
| Inputs, selects (`.form-control`, `.form-label`) | `components/forms/_form-basic.scss` |
| Tables (header background, rows) | `components/tables/_table-basic.scss` |
| Modals | `components/ui/_ui-modal.scss` |
| Tabs | `components/ui/_ui-tab.scss` |
| Stat widgets | `components/widget/_widget-stat.scss` |

### Layout

| To change | File |
|---|---|
| Sidebar (background, menu items, active item) | `layout/sidebar/_sidebar-global.scss`, `layout/sidebar/_sidebar-full.scss` |
| Logo area at top of sidebar | `layout/header/nav-header/_nav-header.scss` |
| Top header bar | `layout/header/_header.scss` |
| Footer | `layout/footer/_footer.scss` |
| Body, headings, base text | `base/_reset.scss` (lines 25, 193), `base/_base.scss` |
| Utility colour classes | `base/_colors.scss`, `base/_helper.scss` |
| Dark mode | `layout/version-dark/` |
| Page-specific styles | `pages/_student.scss`, `pages/_teacher.scss`, `pages/_homepage.scss`, `pages/_page-auth.scss` |

### Hardcoded old colours (these won't follow the variables, so fix them by hand)

- `abstracts/_bs-custom.scss`: `#303972` appears 3 times (lines 12, 14, plus `$dark` on line 112)
- `components/tables/_table-basic.scss`: `#303972` once
- `pages/_homepage.scss`: `#303972` twice

### Runtime theme switches

`src/context/ThemeContext.jsx` puts attributes on `<body>`. The defaults are:

- `data-primary="color_1"` (uses `$primary`). Keep `color_1` as the default.
- `data-theme-version` for light or dark
- `data-sidebarbg` for the sidebar colour

---

## Part 2: Slides 1 and 2 mapped to this repo

### Slide 1, Brand: colour palette and typography

#### Design tokens

| Token | Value | Used for | Goes into |
|---|---|---|---|
| Navy | `#20275D` | Headings, sidebar, footer | `$headings-color`, `$main-color`, `$dark`, `$navy` |
| Indigo | `#272966` | Logo "U", primary dark | `$indigo` |
| Ocean | `#27658C` | Buttons, links, active states | `$primary`, `$ocean` |
| Cyan | `#21A9BF` | Accents, highlights | `$secondary`, `$info`, `$cyan` |
| Aqua | `#6FD3E3` | Glow, illustrations | `$aqua` |
| Ice | `#EAF6FA` | Chips, table headers, panels | `$light`, `$ice` |
| Success | `#1FA67A` | | `$success` |
| Warning | `#F2A93B` | | `$warning` |
| Error | `#E5566D` | | `$danger` |
| Background | `#F5F9FC` | Page background | `$body-bg`, `$mist` |
| Ink | `#121638` | Strong text | `$ink` |
| Muted | `#5B6489` | Body text | `$body-color`, `$body-text`, `$muted` |
| Line | `#DCE6EF` | Borders | `$border`, `$border-light`, `$line` |
| Brand gradient | `135deg, #272966 0% → #27658C 55% → #21A9BF 100%` | Hero, active nav, key buttons | `$brand-gradient` |

#### 1. Base colours: `abstracts/_bs-custom.scss`, lines 10-18

```scss
$body-bg   : #F5F9FC;     // Background (mist)
$body-color: #5B6489;     // Body text (muted), never lighter than this on white
$headings-color: #20275D; // Navy
$b-color: #DCE6EF;
$main-color: #20275D;     // Navy
$bg-color: #ffffff;
$body-text: #5B6489;
$border-light: #DCE6EF;   // Line
$border-main-color: #DCE6EF;
```

#### 2. Brand colours: `abstracts/_bs-custom.scss`, lines 105-112

```scss
$primary  : #27658C !default; // Ocean: buttons, links, active states
$secondary: #21A9BF !default; // Cyan: accents only
$success  : #1FA67A !default;
$info     : #21A9BF !default;
$warning  : #F2A93B !default;
$danger   : #E5566D !default;
$light    : #EAF6FA !default; // Ice: chips, table headers, panels
$dark     : #20275D;          // Navy
```

#### 3. Extra brand tokens: add right after line 112

```scss
$navy  : #20275D;
$indigo: #272966;
$ocean : #27658C;
$cyan  : #21A9BF;
$aqua  : #6FD3E3;
$ice   : #EAF6FA;
$mist  : #F5F9FC;
$ink   : #121638;
$muted : #5B6489;
$line  : #DCE6EF;
$whatsapp-green: #25a55a;
$brand-gradient: linear-gradient(135deg, #272966 0%, #27658C 55%, #21A9BF 100%);
```

#### 4. CSS variables: add inside `:root { }` (lines 115-143)

This lets JSX inline styles use them too, for example `style={{ color: 'var(--navy)' }}`.

```scss
--navy: #{$navy};
--indigo: #{$indigo};
--ocean: #{$ocean};
--cyan: #{$cyan};
--aqua: #{$aqua};
--ice: #{$ice};
--mist: #{$mist};
--ink: #{$ink};
--muted: #{$muted};
--line: #{$line};
--brand-gradient: #{$brand-gradient};
```

#### 5. Radius (design: 10px controls, 14px cards, 16px panels)

- `abstracts/_bs-custom.scss` lines 181-184: keep `0.625rem` (10px) for controls
- `abstracts/_variable.scss` line 124: `$radius: 0.875rem;` (14px, used by cards)
- `abstracts/_variable.scss`: add `$radius-panel: 1rem;` (16px)

#### 6. Borders and shadow: `abstracts/_variable.scss`

```scss
$border: #DCE6EF;                                 // line 5
$shadow: 0 10px 30px rgba(27, 42, 90, 0.13);      // line 6
```

#### 7. Typography: `abstracts/_bs-custom.scss`, lines 22-33

| Design | Size / weight | Change |
|---|---|---|
| Display | 40px / 800 | `$h1-font-size: 2.5rem;`, and set `font-weight: 800` on `h1` in `base/_reset.scss` |
| Heading | 28px / 700 | `$h2-font-size: 1.75rem;` |
| Subheading | 15px / 600 | `$h4-font-size: 0.9375rem;` (`$headings-font-weight: 600` stays) |
| Body | 13px / 400 | `$font-size-base: 0.8125rem;` |
| Caption | 11px | `.text-caption` class (in the kit file below) |

#### 8. Fix hardcoded colours

Replace `#303972` with `$navy` in `components/tables/_table-basic.scss` and `pages/_homepage.scss`.

---

### Slide 2, Components: UI kit

Create **`components/_udevs-kit.scss`** and add this as the last line of `components/_components.scss`:

```scss
@import "./udevs-kit";
```

Keeping all your brand classes in one file keeps them separate from the template.

#### Component map

| Design element | Use this class | Where |
|---|---|---|
| **Save** button (ocean) | `.btn .btn-primary` | Works automatically from `$primary` |
| **Cancel** button (outline) | `.btn .btn-outline-primary` | Works automatically. Check `_ui-button.scss:67` for a 1.5px border. |
| **Enroll now** (gradient) | `.btn .btn-gradient` | **new**, in `_udevs-kit.scss` |
| **Ask price on WhatsApp** | `.btn .btn-whatsapp` | **new**. Use only for price inquiry. |
| Small button | `.btn-sm` | Bootstrap built-in |
| Status chips: approved / pending / interview / absent | `.chip .chip-success`, `.chip-warning`, `.chip-info`, `.chip-danger` | **new** |
| Labelled input (small cyan label inside the box) | `.form-control` + `.field-label` | restyle in `forms/_form-basic.scss`, label class **new** |
| Upload boxes (photo, CNIC front, CNIC back) | `.upload-box` | **new** |
| Card | `.card` | `ui/_ui-card.scss`. Radius comes from `$radius`, so set `border: 1px solid $line`. |
| Card with ocean top border | `.card .card-accent` | **new** |
| Stat card (e.g. 128 Students) | `.stat-card` | **new** |
| Present / Late / Absent control | `.seg-control` | **new** |
| Gradient panel | `.panel-gradient` | **new** |
| Course poster cut-out (dashed) | `.panel-dashed` | **new** |
| Table header (ice background, navy text) | `.table thead th` | `tables/_table-basic.scss` |
| Active sidebar item (gradient) | `.dlabnav .metismenu > li.mm-active > a` | `layout/sidebar/_sidebar-global.scss` |

#### Starter content for `components/_udevs-kit.scss`

```scss
// ---------- Buttons ----------
.btn-gradient {
  background: $brand-gradient;
  color: #fff;
  border: 0;
  &:hover,
  &:focus { color: #fff; filter: brightness(1.08); }
}

.btn-whatsapp {
  background: $whatsapp-green;
  color: #fff;
  border: 0;
  &:hover,
  &:focus { color: #fff; background: darken($whatsapp-green, 6%); }
}

// ---------- Status chips ----------
.chip {
  display: inline-block;
  font-size: 0.6875rem;
  font-weight: 600;
  padding: 0.1875rem 0.625rem;
  border-radius: 1.25rem;

  &-success { background: #dff5ec; color: #157a58; }
  &-warning { background: #fdf0d8; color: #a86c0a; }
  &-info    { background: $ice;    color: $ocean; }
  &-danger  { background: #fbe1e6; color: #b52f46; }
}

// ---------- Inputs ----------
.field-label {
  display: block;
  font-size: 0.625rem;
  font-weight: 600;
  color: $cyan;
}

.upload-box {
  border: 1.5px dashed $cyan;
  border-radius: 0.625rem;
  background: $ice;
  color: $ocean;
  font-size: 0.6875rem;
  text-align: center;
  padding: 0.875rem;
  cursor: pointer;
}

// ---------- Cards ----------
.card-accent { border-top: 4px solid $ocean; }

.stat-card {
  background: #fff;
  border: 1px solid $line;
  border-radius: 0.75rem;
  padding: 0.75rem;

  .stat-value { display: block; font-size: 1.5rem; font-weight: 800; color: $ocean; }
  .stat-label { font-size: 0.6875rem; color: $muted; }
}

// ---------- Attendance segmented control ----------
.seg-control {
  display: inline-flex;
  border: 1.5px solid $line;
  border-radius: 0.5rem;
  overflow: hidden;

  button {
    border: 0;
    background: #fff;
    font-size: 0.65rem;
    padding: 0.25rem 0.625rem;
    color: $muted;
  }
  .is-present { background: $success; color: #fff; }
  .is-late    { background: $warning; color: #fff; }
  .is-absent  { background: $danger;  color: #fff; }
}

// ---------- Panels ----------
.panel-gradient {
  position: relative;
  overflow: hidden;
  border-radius: $radius-panel;
  background: $brand-gradient;
  color: #fff;

  &::after {
    content: '';
    position: absolute;
    right: -30px;
    top: -30px;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: rgba($aqua, 0.4);
  }
}

.panel-dashed {
  border-radius: $radius-panel;
  background: $ice;
  border: 1.5px dashed $cyan;
  color: $ocean;
  font-weight: 600;
  display: grid;
  place-items: center;
}

// ---------- Typography helper ----------
.text-caption { font-size: 0.6875rem; line-height: 1rem; }
```

#### Example usage in JSX

```jsx
<button className="btn btn-gradient">Enroll now</button>
<button className="btn btn-primary">Save</button>
<button className="btn btn-outline-primary">Cancel</button>
<button className="btn btn-whatsapp">Ask price on WhatsApp</button>

<span className="chip chip-success">approved</span>
<span className="chip chip-warning">pending</span>

<div className="stat-card">
  <span className="stat-value">128</span>
  <span className="stat-label">Students</span>
</div>

<div className="seg-control">
  <button className="is-present">Present</button>
  <button>Late</button>
  <button>Absent</button>
</div>
```

---

## Design usage rules (from slide 1)

- Navy for text and structure, ocean for actions, cyan only for accents.
- One gradient per screen: either the hero or the active sidebar item.
- Body text never lighter than `#5B6489` on white.
- Radius: 10px controls, 14px cards, 16px panels.
- WhatsApp green only on the "Ask price" button.

---

## Check when done

Open these template demo pages. They show every component at once, so you can see the new theme everywhere:

- `/ui-button`
- `/ui-badge`
- `/ui-card`
- `/form-element`
- `/table-bootstrap-basic`
