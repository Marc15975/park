export const THEMES = ["light", "dark", "system"] as const;
export type Theme = (typeof THEMES)[number];

const KEY = "theme";
const CHANGE = "theme-change";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Se ejecuta antes del primer pintado, para que no haya un destello claro. Debe coincidir con `applyTheme`. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${KEY}");document.documentElement.dataset.theme=t==="dark"||(t!=="light"&&matchMedia("${DARK_QUERY}").matches)?"dark":"light"}catch(e){}`;

export function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(KEY);
    return THEMES.find((theme) => theme === stored) ?? "system";
  } catch {
    return "system";
  }
}

export function applyTheme() {
  const theme = readTheme();
  const dark = theme === "dark" || (theme === "system" && matchMedia(DARK_QUERY).matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    return; // Sin almacenamiento se sigue al sistema.
  }
  applyTheme();
  window.dispatchEvent(new Event(CHANGE));
}

/** Avisa si cambia la elección (aquí o en otra pestaña) o el tema del sistema. */
export function subscribeTheme(onChange: () => void) {
  const update = () => {
    applyTheme();
    onChange();
  };
  const media = matchMedia(DARK_QUERY);
  media.addEventListener("change", update);
  window.addEventListener("storage", update);
  window.addEventListener(CHANGE, onChange);
  return () => {
    media.removeEventListener("change", update);
    window.removeEventListener("storage", update);
    window.removeEventListener(CHANGE, onChange);
  };
}
