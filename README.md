# TrainBrain 🧠

A React Native puzzle app designed to train your brain and increase cognitive skills. Built with TypeScript and Expo.

## Features

- 🎯 **6 Different Puzzle Types**:
  - Memory Match
  - Math Challenge
  - Pattern Recognition
  - Logic Puzzle
  - Word Puzzle
  - Visual Puzzle

- 🎚️ **3 Difficulty Levels**: Easy, Normal, Hard
- 📊 **10 Puzzles per Round**: Each session consists of 10 puzzles
- 📈 **Progress Tracking**: Real-time score and progress bar
- 🎨 **Modern UI**: Beautiful, intuitive interface

## Project Structure

```
trainbrain/
├── App.tsx                 # Main app entry point with navigation
├── src/
│   ├── components/         # Reusable components
│   │   ├── PuzzleCard.tsx
│   │   ├── DifficultyButton.tsx
│   │   └── PuzzleQuestion.tsx
│   ├── screens/           # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── DifficultySelectionScreen.tsx
│   │   └── PuzzleScreen.tsx
│   ├── constants/         # Constants and configurations
│   │   └── puzzleTypes.ts
│   ├── types/             # TypeScript type definitions
│   │   ├── navigation.ts
│   │   └── puzzle.ts
│   └── utils/             # Utility functions
│       └── puzzleGenerator.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. Navigate to the project directory:
```bash
cd trainbrain
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
   - Press `a` for Android
   - Press `i` for iOS
   - Press `w` for Web
   - Scan the QR code with Expo Go app on your phone

## How to Use

1. **Select a Puzzle**: From the home screen, choose any puzzle type you want to play
2. **Choose Difficulty**: Select Easy, Normal, or Hard difficulty level
3. **Solve Puzzles**: Answer 10 puzzles in the selected category
4. **Track Progress**: See your score and progress in real-time
5. **Review Results**: Get feedback after completing all 10 puzzles

## Technologies Used

- React Native
- TypeScript
- Expo
- React Navigation
- React Native Screens
- React Native Gesture Handler

## Development

The app uses a component-based architecture with TypeScript for type safety. All puzzle types are dynamically generated based on the selected difficulty level.

## License

Private project

