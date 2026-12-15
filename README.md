# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Local mock authentication

Mock authentication is enabled by default in Vite development mode and is always disabled in production builds. Set `VITE_USE_MOCK_AUTH=false` in `.env.local` to disable it locally. Mock signups store passwords in local storage as plain text; use throwaway development credentials only.
