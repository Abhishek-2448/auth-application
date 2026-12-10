# Auth System

A React + Vite login page. The interface uses plain HTML and CSS; Bootstrap and React-Bootstrap have been removed.

## Requirements

- Node.js (LTS recommended)
- npm

## Run locally

1. Extract the project ZIP.
2. Open a terminal in the `Frontend` folder (the folder containing `package.json`).
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite in your browser (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
```

The production files are generated in the `dist` folder. To preview that build locally:

```bash
npm run preview
```

## Project structure

- `src/main.jsx` starts the React application.
- `src/App.jsx` renders the main page.
- `src/pages/Registration/Registration.jsx` contains the login form.
- `src/pages/Registration/Registration.css` styles the login page without Bootstrap.
- `public/images.png` is the image used on the left side.

## Important

The current form is only a front-end demonstration. On submit, it prevents the browser's default page reload and logs the entered email and password to the browser console. It does **not** authenticate a user. Connect `handleSubmit` in `Registration.jsx` to your backend login API before using real accounts. Do not log passwords in a real application.
