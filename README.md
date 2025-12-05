# Digital Clock

A lightweight and visually appealing digital clock built with **Vite**, **React**, and **Bootstrap**.  
The application displays the current time with a neon‑glow effect and auto‑updates every second.

## Features

- Live digital clock updating every second  
- 12‑hour format with AM/PM indicator  
- Neon‑glow visual effect using pure CSS  
- Fully responsive layout powered by Bootstrap  
- Clean component structure:
  - `DigitalClock` component
  - Custom `useClock` hook for time logic

## Technology Stack

- **React** (Vite + JSX)
- **Bootstrap** for layout and alignment  
- **Custom CSS** for neon glow effect  
- **JavaScript (ES Modules)**

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/digital-clock.git
cd digital-clock
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173/
```

## Build for Production

```bash
npm run build
```

The production-ready output will be available inside the `dist` folder.

## Folder Structure

```
src/
  components/
    DigitalClock.jsx
  hooks/
    useClock.js
  styles/
    glow.css
  App.jsx
  main.jsx
```

This separation ensures maintainability by isolating UI, logic, and styling.

## Customization

The neon glow and gradient effects are defined in `glow.css`.  
You can modify the gradient, blur intensity, or animation speed to fit your design preferences.

## License

This project is open for personal and educational use.  
Feel free to modify and adapt it as needed.
