import type { PropsWithChildren } from "react";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";

export type Density = "compact" | "default" | "comfortable";
export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";

const THEME_STORAGE_KEY = "krondocs:theme";
const LEGACY_THEME_STORAGE_KEY = "blandskron:theme";

const ThemeContext = createContext<{
  density: Density;
  setDensity: (density: Density) => void;
  theme: Theme;
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
} | null>(null);

function getSystemTheme(): Theme {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return "dark";
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function initialPreference(): ThemePreference {
  const stored = document.documentElement.dataset.themePreference;
  return stored === "dark" || stored === "light" ? stored : "system";
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [density, setDensity] = useState<Density>(() => {
    const saved = document.documentElement.dataset.density;
    return saved === "compact" || saved === "comfortable" ? saved : "default";
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.density = density;
    try {
      localStorage.setItem("krondocs:density", density);
    } catch {
      // Keep the current density in memory when storage is blocked.
    }
  }, [density]);

  const [preference, setPreference] =
    useState<ThemePreference>(initialPreference);
  const [systemTheme, setSystemTheme] = useState<Theme>(getSystemTheme);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => setSystemTheme(media.matches ? "light" : "dark");
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const theme: Theme = preference === "system" ? systemTheme : preference;

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePreference = preference;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0d0d0d" : "#ffffff");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
      localStorage.setItem(LEGACY_THEME_STORAGE_KEY, theme);
    } catch {
      /* The theme still works for this tab. */
    }
  }, [theme, preference]);

  const value = useMemo(
    () => ({
      density,
      setDensity,
      theme,
      preference,
      setPreference,
      toggleTheme: () =>
        setPreference((current) => {
          const resolved = current === "system" ? systemTheme : current;
          return resolved === "dark" ? "light" : "dark";
        }),
    }),
    [density, theme, preference, systemTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme requiere ThemeProvider");
  return context;
}
