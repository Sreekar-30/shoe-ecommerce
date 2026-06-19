import { createContext, useMemo, useState } from "react";

const defaultTheme = {
  gradientFrom: "#0f172a",
  gradientTo: "#334155",
  accent: "#f97316",
  glow: "rgba(249, 115, 22, 0.35)",
};

const ThemeContext = createContext(null);

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(defaultTheme);

  const value = useMemo(
    () => ({
      theme,
      setThemeFromVariant: (variant) => {
        if (!variant) return;
        setTheme({
          gradientFrom: variant.gradientFrom,
          gradientTo: variant.gradientTo,
          accent: variant.accent,
          glow: variant.glow,
        });
      },
      resetTheme: () => setTheme(defaultTheme),
    }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export { ThemeContext, ThemeProvider };
