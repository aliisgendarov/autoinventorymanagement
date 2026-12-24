# Car List

A React application for managing a car collection. The page is split into two panels: the car list with sorting controls on the left, and a form for adding and editing cars on the right.

## Features

- View cars with their image, model, vendor and price
- Add a new car using the form
- Edit and update an existing car
- Sort by price (high to low) or name (A-Z)

## Tech Stack

- React (functional components and hooks)
- use-immer for immutable state updates
- CSS

## Project Structure

```
src/
├── App.js             # state and main logic
└── components/
    ├── CarCard/       # single car details
    ├── CarForm/       # add and update form
    ├── CarList/       # list of cars
    └── SortControls/  # sorting buttons
```

## Getting Started

```bash
npm install
npm start
```

> Data is kept in component state and resets when the page is reloaded.