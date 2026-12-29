export type color_mode = "system" | "light" | "dark";

export function sync_color_mode(color_mode: color_mode) {
  if (color_mode == "light" || color_mode == "dark") {
    document.documentElement.setAttribute("color-mode", color_mode);
  } else if (color_mode == 'system') {
    const query = window.matchMedia("(prefers-color-scheme: dark)");

    function sync_system() {
      document.documentElement.setAttribute("color-mode", query.matches ? "dark" : "light");
    }

    sync_system();
    query.addEventListener("change", sync_system);
  }
}