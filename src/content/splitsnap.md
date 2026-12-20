---
title: "SplitSnap"
slug: "splitsnap"
client: "Web PWA · Android · Windows"
category: "Web App"
services: "Integer-Paise Math, AI Receipt OCR, UPI QR"
year: "2026"
period: "Nov 2026"
featuredImage: "./images/splitsnap/cover.svg"
liveSite: "https://splitsnapp.pages.dev/"
liveLabel: "Open SplitSnap"
tags: ["React", "TypeScript", "PWA", "Fintech", "OCR"]
isFeatured: true
isDraft: false
order: -1
description: "Fair-share group expense and multi-stop cab route splitter across Web PWA, Android, and Windows — featuring integer-paise Largest Remainder rounding (exact to ₹0.01), AI receipt OCR, Hinglish voice split commands, trip ledgers, and dynamic UPI QR stubs."
---

Splitting a multi-stop cab ride or long group bill shouldn't require a spreadsheet or lose paise to floating-point rounding. SplitSnap solves real-world group splits across Web PWA, Android, and Windows.

Engineering highlights:
- **Integer-Paise Math Engine:** Converts all rupee amounts into integer paise with Largest Remainder rounding so shares always sum to the exact total down to ₹0.01.
- **Leg-by-Leg Route Splitter:** Computes asymmetric cab fares across multi-stop routes (tested on real Kolkata routes such as Birla High School → Avani Oxford → Salt Lake Sector V → CCU Airport).
- **AI Receipt OCR + Hinglish Voice:** Parses receipts/carts and mixed English/Hinglish split commands, allocating taxes, fees, and discounts proportionally.
- **Trip Ledger, Gift Pools & Multi-UPI QR:** Minimizes group debt transfers, handles fixed-cap gift pools, adds a tip/remainder spinner, and generates dynamic UPI QR stubs.
