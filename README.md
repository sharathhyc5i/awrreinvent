# AWS re:Invent 2026 Intelligence Dashboard

A research intelligence dashboard developed using:

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- D3.js
- d3-cloud
- Lucide React
- Framer Motion

## Features

1. Overview & Key Highlights
2. Insights & Trends
3. Strategic Implications
4. Recommendations for Microsoft
5. Day 1 Announcements
6. Day 2 Announcements

## Layout

The dashboard uses a strict split layout.

- Fixed left sidebar: 290px
- Flexible right workspace
- Independently scrollable workspace
- Expandable Day-Specific Announcements navigation

## Installation

Install dependencies:

npm install

## Development

Run:

npm run dev

## Production Build

Run:

npm run build

## Preview

Run:

npm run preview

## Announcement Data

Day 1:
src/data/day1.json

Day 2:
src/data/day2.json

Each announcement contains:

- ID
- Title
- Category
- Description
- Status
- Day
- Date
- Source URL
- Source label
- Verification status

## Analytics

The analytics engine automatically calculates:

- Total announcement records
- Category distribution
- Day-wise distribution
- Status distribution
- Word frequency

## Research Validation

The initial announcement records are preliminary research entries.

Validate individual AWS announcements, publication dates,
availability status and source URLs before external publication.