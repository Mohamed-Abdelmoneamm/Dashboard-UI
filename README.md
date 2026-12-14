# Dashboard UI · min3m Workspace

![Vue 3](https://img.shields.io/badge/Vue_3-184F44?style=flat&logo=vuedotjs&logoColor=4FC08D)
![Vite 6](https://img.shields.io/badge/Vite_6-263447?style=flat&logo=vite&logoColor=B4A2FF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-263447?style=flat&logo=tailwindcss&logoColor=38BDF8)
![JavaScript](https://img.shields.io/badge/JavaScript-263447?style=flat&logo=javascript&logoColor=F7DF1E)

Create a project, change the theme, then refresh the page. The workspace remembers your changes and your theme in the same browser.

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
