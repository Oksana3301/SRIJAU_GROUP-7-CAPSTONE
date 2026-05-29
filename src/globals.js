// globals.js — recreates the global-scope contract the prototype relies on.
//
// The original prototype was loaded by an in-browser Babel runtime where every
// file shared one global scope: React + its hooks were globals, and each file
// hung its exports off `window`. Vite/ES-modules give every file its OWN scope,
// so we re-publish React and its hooks onto the global object here. Because this
// module is imported FIRST in main.jsx (before any prototype file), every later
// module sees `React`, `useState`, `useEffect`, … as globals — exactly as before.
import React from "react";

if (typeof window !== "undefined") {
  window.React = React;

  // Re-publish the hooks/APIs the prototype calls bare (e.g. `useState(...)`).
  const api = [
    "useState", "useEffect", "useLayoutEffect", "useRef", "useMemo",
    "useCallback", "useContext", "useReducer", "useImperativeHandle",
    "useId", "useTransition", "useDeferredValue", "useSyncExternalStore",
    "createContext", "createElement", "cloneElement", "Fragment",
    "memo", "forwardRef", "Children", "isValidElement",
  ];
  for (const k of api) {
    if (React[k] !== undefined) window[k] = React[k];
  }
}

export default React;
