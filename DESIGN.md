---
version: alpha
name: Mawar Sistem — Rose Editorial Corporate
description: Tactile print-inspired 5-token rose palette paired with modular Bootstrap 5 company profile architecture.
colors:
  primary: "#231F20"
  secondary: "#4D4648"
  tertiary: "#F7C6D0"
  neutral: "#FAF6F0"
  seafoam: "#BCE0D5"
  butter: "#F6E2A1"
  rose-deep: "#9E3B56"
typography:
  h1:
    fontFamily: "Bricolage Grotesque, Space Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body-md:
    fontFamily: "DM Sans, Inter, Segoe UI, system-ui, sans-serif"
    fontSize: 1.0625rem
    lineHeight: 1.65
  mono:
    fontFamily: "IBM Plex Mono, JetBrains Mono, ui-monospace, monospace"
    fontSize: 0.78rem
    letterSpacing: "0.06em"
rounded:
  none: 0px
  pill: 999px
spacing:
  section-mobile: 64px
  section-desktop: 92px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.primary}"
    borderColor: "{colors.primary}"
    rounded: "{rounded.none}"
    shadow: "4px 4px 0 #231F20"
  frame-card:
    backgroundColor: "{colors.neutral}"
    borderColor: "{colors.primary}"
    shadow: "6px 6px 0 #F7C6D0"
---

## Overview

Mawar Sistem adapts the 5-token **Roseware Systems** visual identity (`#FAF6F0` cream, `#F7C6D0` rose, `#BCE0D5` seafoam, `#F6E2A1` butter, `#231F20` charcoal ink) onto the full modular **Bootstrap 5 Company Profile** structure (`partials/`, `sections/`, `pages/`). Zero gradients, zero generic Bootstrap blue (`#0d6efd`), and zero soft blur-shadow mush.

## Colors

- **Cream (`#FAF6F0`):** Warm editorial paper ground for body copy and resting cards.
- **Ink (`#231F20`):** Deep charcoal for typography, `1px` structural rules, dark section grounds, and tactile offset shadows.
- **Rose (`#F7C6D0`):** Signature primary interactive fill, brand highlight badge, and offset frame shadow (`11.4:1` contrast with `#231F20`).
- **Seafoam (`#BCE0D5`):** Calm secondary canvas for technical previews, architecture cards, and alternating editorial bands (`12.2:1` contrast with `#231F20`).
- **Butter (`#F6E2A1`):** Warm highlight for status pills, navbar CTAs, and callout badges (`13.2:1` contrast with `#231F20`).
- **Rose Deep (`#9E3B56`):** Accessible accent ink for small inline labels/links on cream surfaces (`5.9:1` contrast on `#FAF6F0`).

## Component Principles

- **Sharp Geometry (`0px` radius) vs. Pills (`999px`):** Structural cards, inputs, and buttons stay square with crisp `1px solid #231F20` borders; metadata tags and nav hover capsules use pills for visual rhythm.
- **Tactile Print Press Motion:** Primary buttons cast a solid `4px 4px 0 #231F20` offset shadow that compresses cleanly (`translate(2px, 2px)`) on hover.
- **Offline Reliability:** Uses local Bootstrap v5.0.2 assets and clean local font stacks so zero external requests fail.
