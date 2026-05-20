# Spirited A-Waygu: Conveyor Belt Sushi

A TypeScript and Next.js technical assessment focused on object-oriented design, asynchronous programming, and interactive UI development.

## Overview

This project simulates a conveyor belt sushi restaurant where plates of sushi are continuously added, removed, and displayed in real time. The application demonstrates:

- TypeScript class inheritance
- Async/await and timed operations
- State management and data modelling
- Dynamic UI rendering with React and Next.js
- Interactive component design
- Optional animations and visual enhancements

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

---

# Tech Stack

- TypeScript
- React
- Next.js
- TailwindCSS
- Async/Await
- Functional React Components
- Hooks-based state management

---

# Features

## Food & Plate Modelling

### Plate Class

Represents a sushi plate containing:

- Plate size
- Plate colour
- Collection of food items

### Platter Class

Extends the base plate model by introducing platter shapes:

- Round
- Square
- Oval
- Triangular

The project uses strong TypeScript typing and enums/unions where appropriate to ensure type safety and maintainability.

---

# Conveyor Belt Simulation

The sushi belt behaves as a continuously updating queue of plates.

## Belt Operations

### Add Plates

New plates are automatically added to the conveyor belt at fixed intervals.

### Remove Oldest Plate

The oldest plate on the belt is removed every 10 seconds to simulate belt rotation.

### Random Plate Removal

Random plates may be removed between 10–20 second intervals to simulate patrons taking food from the belt.

### Belt Statistics

The application tracks:

- Current number of plates on the belt
- Total unique food items currently available

---

# UI Components

## Belt Component

Displays all active plates currently moving along the sushi belt.

### Features

- Dynamic rendering of plates
- Animated entry/removal transitions
- Real-time updates

---

## Plate Component

Displays:

- Plate colour
- Plate size
- Plate shape
- Foods currently on the plate

Different platter shapes are visually represented in the UI.

---

## Food Component

Represents individual sushi items on a plate.

### Interactions

- Click a food item to remove it from the plate
- Updates state dynamically in real time

---

# Project Structure

```txt
src/
├── app/
├── components/
│   ├── actions/
│   ├── belt/
│   ├── form/
│   └── ui/
└── lib/
    ├── constants/
    ├── hooks/
    ├── models/
    ├── types/
    └── utils.ts
```
