Embassy CRM Frontend Style Guide
1. Brand Identity
Tone: Premium, heritage-inspired, minimalist.

Whitespace: Generous spacing for a clean, uncluttered feel.

Typography: Crisp, modern fonts with strong hierarchy.

2. Color Palette (Design Tokens)
Token Name	Hex Code	Usage
Heritage Crimson	#8B1A1A	Primary CTAs, active states, nav highlights
Estate Gold	#C9A84C	Accents, highlights, revenue metrics
Ink Black	#1A1A1A	Headings, text, dark UI
Ivory Parchment	#FAF7F2	Light backgrounds, cards
Cool Grey	#E5E5E5	Borders, dividers, disabled states
Pure White	#FFFFFF	Cards, modals, overlays


3. Typography
Primary Font: Geist (via next/font)

Fallbacks: sans-serif

Hierarchy:

h1: 32px, bold, Ink Black

h2: 24px, semi-bold, Ink Black

h3: 20px, medium, Ink Black

body: 16px, regular, Ink Black

caption: 14px, regular, Cool Grey

4. Components
Buttons

Primary: Heritage Crimson background, Pure White text

Secondary: Estate Gold border, Estate Gold text

Disabled: Cool Grey background, Ivory Parchment text

Cards

Background: Ivory Parchment or Pure White

Shadow: shadow-md with subtle transition

Inputs

Border: Cool Grey

Focus: Estate Gold outline

Tables

Header: Ink Black text, Ivory Parchment background

Rows: Alternating Pure White / Ivory Parchment

Modals

Background: Pure White

Overlay: Semi-transparent Ink Black

Badges

Success: Estate Gold

Warning: Heritage Crimson

Neutral: Cool Grey

5. Layout & Spacing
Grid: 12-column responsive grid

Spacing Scale: Tailwind defaults + Embassy tokens

spacing-2 (8px), spacing-4 (16px), spacing-8 (32px)

Breakpoints: Mobile-first (sm, md, lg, xl)

6. Interaction & Motion
Transitions: transition-all duration-300 ease-in-out

Hover States: Slight elevation (shadow-lg) + color shift

Drag-and-Drop: Smooth animations via @dnd-kit

7. Dark Mode
Background: Ink Black

Text: Ivory Parchment

Cards: Dark Grey (#2A2A2A)

Accent: Estate Gold

8. Charts (Recharts)
Revenue Trends: Line chart, Estate Gold line, Ivory background

Conversion Funnel: Heritage Crimson + Estate Gold gradient

Team Performance: Bar chart, Ink Black bars

Lead Sources: Pie chart, Embassy palette slices