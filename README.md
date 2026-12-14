# Dashboard UI · min3m Workspace

![Vue 3](https://img.shields.io/badge/Vue.js-3-42b883?logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=111)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0284C7?logo=tailwindcss&logoColor=white)

A responsive eight-page dashboard built with Vue 3, Tailwind CSS and Vite. Track projects, courses and tasks with search, dark mode and local preferences.

[Open the dashboard](https://dashb0ard-ui.netlify.app/)

Tailwind utilities handle the responsive grids, navigation and page layout. Shared styles and theme colors live in `src/styles.css`. The Vue views keep their chart and widget styles scoped. Font Awesome icons come from npm.

## Development

```sh
npm ci
npm run dev
```

Build the static site with `npm run build` and preview it with `npm run preview`.

## Pages and interactions

- Dashboard overview, projects, courses, files, people, profile, plans, and settings.
- Search and responsive navigation across the workspace.
- Project creation, course progress, file selection, profile editing, and preferences.
- Theme, drafts, tasks, and demo workspace data persist in browser `localStorage`.

The app is a frontend demo. It does not connect to an account, storage service, or backend API.
