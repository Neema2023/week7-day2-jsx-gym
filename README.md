# Week 7 - Day 2: JSX Syntax & Rendering Elements

A complete React + Vite project for practicing the JSX concepts in Derrick Mugisha's Week 7, Day 2 class notes.

## Learning objectives covered

- Explain JSX and understand that it is transformed into JavaScript React element instructions.
- Use one root element and React Fragments.
- Close every JSX tag.
- Use `className`, `htmlFor`, and camelCase DOM properties.
- Embed JavaScript expressions with `{}`.
- Understand why statements such as `if` and `for` cannot be placed directly inside JSX braces.
- Use inline style objects.
- Render images from both `public/` and `src/assets/`.
- Understand that React elements are immutable snapshots.
- Convert a small HTML example into valid JSX.

## Requirements

- Node.js 18 or newer
- npm

## Run the project (Windows CMD or PowerShell)

1. Extract the ZIP file.
2. Open the extracted `week7-day2-jsx-gym` folder in VS Code.
3. Open Terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

To check that the production build works:

```bash
npm run build
```

## Project structure

```text
week7-day2-jsx-gym/
├── public/
│   └── images/
│       └── react-mark.svg
├── src/
│   ├── assets/
│   │   └── jsx-gym.svg
│   ├── components/
│   │   ├── ExerciseCard.jsx
│   │   ├── Header.jsx
│   │   └── SectionTitle.jsx
│   ├── data/
│   │   └── exercises.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## The 10 JSX Gym exercises

1. JSX greeting and expressions
2. One root element and fragments
3. Correct JSX attributes (`className`, `htmlFor`, camelCase)
4. JavaScript expressions in JSX
5. Conditional rendering
6. Rendering a list with `map()` and stable keys
7. Inline styles with JavaScript objects
8. Rendering an image from `public/`
9. Rendering an imported image from `src/assets/`
10. Converting HTML into JSX

Open the **Exercises** section in the app. Each exercise includes its goal and an example answer. Try to solve it yourself before opening the answer.

## Important notes

- JSX is not HTML. It is syntax that lets you write UI descriptions inside JavaScript.
- Use `{expression}` when you want JavaScript to produce a value in JSX.
- Use `if`, `for`, and other statements outside JSX, or use expression patterns such as a ternary and `map()`.
- JSX elements are immutable. When data changes, React renders a new element description.
- Prefer reusable CSS classes or a utility framework for larger styling needs; inline style objects are useful for dynamic or one-off styles.
