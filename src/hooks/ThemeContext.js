import { createContext, useEffect, useState } from "react";
import { readSaved, save } from "./storage";
export let ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  let [theme, setTheme] = useState(() => (readSaved("theme", "dark") === "light" ? "light" : "dark"))

  // public/index.html sets the same attribute before the first paint
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    save("theme", theme)
  }, [theme]);
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
