# Daily Quest App

A gamified productivity app that generates personalized daily quests based on user data to help gain experience points.

## Features

- User profile setup with personal information (sex, age, occupation, city, country)
- Personalized quest generation based on user data
- Quest completion tracking
- Experience points system
- Local storage for data persistence

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

1. Fill out the user profile form with your information.
2. The app will generate 5 daily quests tailored to your profile.
3. Complete quests by clicking the "Complete" button to earn experience points.
4. Your progress is saved locally in your browser.

## Technologies Used

- React
- TypeScript
- Vite
- Local Storage API
  import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
