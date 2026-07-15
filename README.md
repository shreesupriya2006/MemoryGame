# AetherMatch — Premium Memory Card Game

**AetherMatch** is a visually stunning, fully responsive "Memory Card Matching Game" web application. Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, it features a premium dark-mode glassmorphic aesthetic, neon glow accents, fluid 3D card flipping animations, and a canvas-based confetti victory screen.

It is designed to be fully runnable, easily pushed to GitHub, and instantly deployable to Vercel.

---

## 🎮 Features

- **Dynamic Grid Sizes (Difficulty)**: 
  - ⚡ **Easy**: 4x4 grid (8 pairs of matching cards)
  - 🔥 **Medium**: 6x6 grid (18 pairs of matching cards)
- **Built-in Game Themes**: Switch between 4 custom visual emoji sets instantly:
  - 🎮 **Gaming & Fun** (Classic emojis)
  - 🐼 **Cute Animals** (Cute animals)
  - 💻 **Tech & Coding** (Coding/hardware icons)
  - 🔢 **Symbols & Numbers** (Math & signs)
- **Interactive Game Stats**:
  - **Running Timer**: Starts automatically on the first card flip and stops when the board is cleared.
  - **Move Counter**: Tracks pairs flipped (1 move = 2 flipped cards).
  - **Accuracy Scoring**: Computes a percentage score comparing your moves against a perfect play.
- **Micro-Animations & Visuals**:
  - CSS-based **3D Card Flip** transition effects.
  - Interactive neon hover states and matching status glows (green border pulse on match).
  - **Confetti Victory Screen**: Canvas-powered particle explosion upon winning (requires no external libraries).
- **Responsive Layout**: Designed to look and feel premium on mobile, tablet, and desktop viewports.

---

## 🛠️ Technology Stack

1. **Framework**: [Next.js](https://nextjs.org/) (Latest App Router template)
2. **Languages**: TypeScript, JavaScript
3. **Styling**: Tailwind CSS, CSS Variables for glassmorphic styles
4. **State Management**: Built-in React Hooks (`useState`, `useEffect`, `useRef`, `useCallback`)
5. **No External Packages**: Fully self-contained gameplay engine, custom utility hook, and confetti canvas.

---

## 🚀 How to Run Locally

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) installed on your system.

### 2. Installation
Clone or copy this directory to your local drive and navigate to it:
```bash
cd "Memory Game"
```

Install the dependencies:
```bash
npm install
```

### 3. Run Development Server
Start the Next.js local server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to play the game!

### 4. Build Production Bundle
To build the application for production, compile types, and run ESLint checks:
```bash
npm run build
```

---

## 🌐 How to Push to GitHub

You can initialize a local Git repository and push this project to GitHub using the following terminal commands:

1. **Initialize Git & Stage Files**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AetherMatch memory card game"
   ```

2. **Link to GitHub Repository**:
   Create a new blank repository on GitHub (do not initialize with README, license, or gitignore), then link it:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

---

## ⚡ How to Deploy on Vercel

### Option A: Via GitHub Integration (Recommended)
1. Go to the [Vercel Dashboard](https://vercel.com/new).
2. Click **Import Project** and authorize Vercel to access your GitHub repositories.
3. Select your `AetherMatch` repository.
4. Keep the default settings (Vercel automatically detects Next.js build settings and environment) and click **Deploy**.
5. Your project will be built and deployed to a public URL within a minute!

### Option B: Via Vercel CLI (Command Line)
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Navigate to your project directory and login/initialize the project:
   ```bash
   vercel
   ```
3. Follow the CLI prompts (link to your Vercel account, keep default settings).
4. Run the production deployment:
   ```bash
   vercel --prod
   ```
