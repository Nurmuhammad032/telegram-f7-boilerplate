import { useEffect } from "react";
import { useTheme } from "~shared/lib";

export const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isModifier = event.metaKey || event.ctrlKey;
      if (!isModifier) return;

      const isB = event.key.toLowerCase() === "b" || event.code === "KeyB";
      if (!isB) return;

      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        const isFormField =
          tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
        if (isFormField || target.isContentEditable) return;
      }

      event.preventDefault();
      const nextTheme = theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [theme, setTheme]);

  return null;
};
