import { defineConfig } from "vite";

// The prototype files use a classic, global `React` (no per-file import) and the
// JSX classic runtime (React.createElement). globals.js publishes React + hooks
// onto window before any prototype module evaluates, so we tell esbuild to use
// the classic JSX transform here rather than auto-importing a runtime.
export default defineConfig({
  esbuild: {
    jsx: "transform",
    jsxFactory: "React.createElement",
    jsxFragment: "React.Fragment",
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: "dist",
  },
});
