# Design System — Subtle & Simple

Inspired by: qleano.se (service clarity) + humblytics.com (SaaS spacing)

## Foundation

| Token | Value |
|---|---|
| Background | `bg-white` |
| Surface | `bg-slate-50` |
| Text primary | `text-slate-900` |
| Text secondary | `text-slate-500` |
| Border | `border-slate-200` |
| Radius | `rounded-xl` |
| Shadow | `shadow-sm` |
| Accent | `bg-blue-600` / `text-blue-600` |
| Accent hover | `bg-blue-700` |
| Success/trust | `text-emerald-600` |
| Warning | `bg-amber-50 border-amber-200` |

## Typography

| Role | Class |
|---|---|
| H1 | `text-4xl font-bold tracking-tight text-slate-900` |
| H2 | `text-2xl font-semibold text-slate-900` |
| H3 | `text-lg font-semibold text-slate-900` |
| Body | `text-base text-slate-600 leading-relaxed` |
| Small | `text-sm text-slate-500` |
| Stat | `text-3xl font-bold text-slate-900` |

## Components

### CTA Button (primary)
`bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors`

### CTA Button (secondary)
`border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium px-6 py-3 rounded-xl transition-colors`

### Card
`bg-white border border-slate-200 rounded-xl shadow-sm p-6`

### Input
`w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500`

### Trust badge
`flex items-center gap-2 text-sm text-slate-600`
Icon: emerald checkmark

### Stat block
`text-3xl font-bold text-slate-900` + `text-sm text-slate-500 mt-1`

## Layout

### Hero (two-column)
- Left: H1 + subline + 3 trust badges + star rating
- Right: Card with lead form
- Gap: `gap-16`
- Max width: `max-w-6xl mx-auto px-6`

### Sections
- Vertical padding: `py-16` or `py-24`
- Alternating: white / slate-50

### Prose (article body)
- Max width: `max-w-2xl`
- Line height: `leading-8`
- H2 spacing: `mt-12 mb-4`
