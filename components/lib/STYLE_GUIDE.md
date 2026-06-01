# Embassy CRM — Design System Style Guide

## Brand Identity
The Embassy Catering (Est. 1948) is a luxury multi-cuisine caterer. The CRM reflects
75 years of heritage through a premium, restrained aesthetic — never flashy, always refined.

---

## Color Palette

| Token              | Hex       | Usage                                          |
|--------------------|-----------|------------------------------------------------|
| Heritage Crimson   | #8B1A1A   | Primary CTAs, active nav, important actions    |
| Estate Gold        | #C9A84C   | Revenue metrics, accents, success highlights   |
| Ink Black          | #1A1A1A   | Primary text, headings, sidebar background     |
| Ivory Parchment    | #FAF7F2   | Page backgrounds, card surfaces, hover states  |
| Cool Grey          | #E5E5E5   | Borders, dividers, disabled elements           |
| Pure White         | #FFFFFF   | Card backgrounds, modals, overlays             |

---

## Typography

| Role         | Font              | Weight   | Size    |
|--------------|-------------------|----------|---------|
| Page Title   | System / Inter    | 700 Bold | 30px    |
| Section Head | System / Inter    | 600      | 20px    |
| Card Label   | System / Inter    | 400      | 14px    |
| Eyebrow Text | System / Inter    | 600      | 11px    |
| Body         | System / Inter    | 400      | 14px    |
| Caption      | System / Inter    | 400      | 12px    |

---

## Spacing Scale

| Token | Value |
|-------|-------|
| xs    | 4px   |
| sm    | 8px   |
| md    | 16px  |
| lg    | 24px  |
| xl    | 32px  |
| 2xl   | 48px  |

---

## Shadows

| Token | Value                                |
|-------|--------------------------------------|
| sm    | 0 1px 3px rgba(0,0,0,0.06)          |
| md    | 0 4px 12px rgba(0,0,0,0.08)         |
| lg    | 0 8px 24px rgba(0,0,0,0.10)         |

---

## Components

### Button
- Primary: Heritage Crimson bg, white text
- Secondary: Ivory bg, ink text, grey border
- Ghost: transparent, grey text
- Danger: Red bg, white text

### Badge / Stage Pills
- Confirmed → green-100 / green-700
- Proposal  → blue-100 / blue-700
- Tasting   → yellow-100 / yellow-700
- Enquiry   → gray-100 / gray-600

### Cards
- White background, 1px coolGrey border, rounded-xl, shadow-sm
- Dark mode: #1C1C1C background, white/10 border

---

## Layout

- Sidebar: 256px fixed, Ink Black bg
- Top Bar: 56px height, white/dark bg, search + actions
- Content: flex-1, scrollable, p-8 padding on all pages
- Grid: 1 col mobile → 2-3 cols tablet → 3-4 cols desktop

---

## Dark Mode
- Enabled via `.dark` class on `<html>`
- Toggled by user via sun/moon button in TopBar
- Persisted in localStorage

---

## Design Principles
1. Generous whitespace — never crowded
2. Hierarchy through size and weight, not decoration
3. Color used sparingly — only for status and emphasis
4. Smooth transitions on all interactive elements (150ms)
5. Mobile-first — sidebar collapses, tables scroll horizontally