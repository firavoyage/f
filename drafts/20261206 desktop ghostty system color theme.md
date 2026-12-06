# . config

```
# color theme
window-theme = system
theme = light:iTerm2 Solarized Light,dark:Ghostty Default Style Dark

# normalize: keep terminal alive after failure (like with `set -e`)
wait-after-command = true
abnormal-command-exit-runtime = 0

# normalize: go home for new terminals while letting tmux inherit
window-inherit-working-directory = false
# working-directory = home

# normalize: add scrollbar # need version >= 1.3
scrollbar = system

# normalize: use ctrl v instead of ctrl shift v # might cause conflicts
keybind = ctrl+v=paste_from_clipboard

# simplify: disable the "are you sure you want to close?" confirmation
confirm-close-surface = false

# simplify: disable the paste-protection warning
clipboard-paste-protection = false

# style: make it fullscreen by default
fullscreen = true
window-width = 9999
window-height = 9999
```

# can you use ghostty in light mode

12:01 AM

### can you use ghostty in light mode

 \[Highlight start\] **Yes, you can use Ghostty in light mode** \[Highlight end\] . You can either lock Ghostty into a permanent light theme or configure it to switch automatically with your operating system's appearance. [](https://ghostty.org/docs/features/theme)

#### How to Set Up Light Mode

You can configure your theme by editing your Ghostty configuration file, typically located at `~/.config/ghostty/config` (or opened on macOS with `Cmd + ,`). [](https://www.youtube.com/watch?v=3LLmUk5%5Fl30&t=131)

* **Permanent light mode.** Add `theme = <light-theme-name>` to your config file, such as `theme = Rose Pine Dawn` or `theme = Builtin Solarized Light`.
* **Automatic OS switching.** Pair a light and dark theme using the syntax `theme = light:<light-theme>,dark:<dark-theme>`. For example, `theme = light:Catppuccin Latte,dark:Catppuccin Frappe`. Both `light:` and `dark:` must be specified for Ghostty to follow your system settings.
* **Window decorations.** Set `window-theme = system` if you also want the window title bar and borders to match your OS light mode.
* **Apply changes.** Save your configuration file and reload Ghostty using `Cmd + Shift + ,` on macOS or `Ctrl + Shift + ,` on Linux. [](https://github.com/ghostty-org/ghostty/discussions/3168)

#### Finding Light Themes

Ghostty ships with hundreds of built-in themes. You can preview and filter them directly from your terminal: [](https://ghostty.org/docs/features/theme)

* **Interactive preview.** Run `ghostty +list-themes` to open a searchable preview window where you can browse color palettes in real time.
* **Filter light themes.** Run `ghostty +list-themes --color=light` (available in Ghostty 1.4.0 and later) to print a list of light-background themes. [](https://zenn.dev/secula/articles/7d73170e528988?locale=en)

More details are available in the [Ghostty Theme Documentation](https://ghostty.org/docs/features/theme). 

Would you like recommendations for popular **light themes** in Ghostty, or help setting up **custom background and text colors**?

+4

## use solariazed light for light, default for dark

use solariazed light for light, default for dark

12:01 AM

### use solariazed light for light, default for dark

To use Solarized Light in light mode while keeping Ghostty's default look in dark mode, add **`theme = light:Builtin Solarized Light,dark:Ghostty Default Style Dark`** to your configuration file. [](https://github.com/ghostty-org/ghostty/discussions/5437)

#### Setup Steps

1. **Open your config file.** Edit `~/.config/ghostty/config` (or press `Cmd + ,` on macOS).
2. **Add the theme rule.** Paste the following line (removing any existing `theme =` line):  
ini  
```  
theme = light:Builtin Solarized Light,dark:Ghostty Default Style Dark  
```  
  
_(Note: Ghostty also ships with `iTerm2 Solarized Light` if you prefer that variant—you can compare both by running `ghostty +list-themes`.)_
3. **Reload Ghostty.** Save the file and press `Cmd + Shift + ,` on macOS or `Ctrl + Shift + ,` on Linux to apply the change immediately. [](https://ghostty.org/docs/features/theme)

#### Troubleshooting

* **If `Ghostty Default Style Dark` isn't recognized on an older version:** Run `ghostty +list-themes --plain | grep -i default` to check the exact built-in name, or create an empty file at `~/.config/ghostty/themes/default-dark` and use `theme = light:Builtin Solarized Light,dark:default-dark` so Ghostty falls back to its hardcoded defaults in dark mode.
* **Sync the window title bar:** Add `window-theme = system` to your config if you want the top window border to switch between light and dark alongside the terminal canvas.

More details on theme syntax and custom theme files are available in the [Ghostty Theme Documentation](https://ghostty.org/docs/features/theme). 

Would you like to adjust **font weight or contrast** for Solarized Light, or configure **transparent backgrounds**?

+2

## use system

use system

12:02 AM

### use system

To sync Ghostty's window frame and title bar with your operating system alongside your Solarized Light and default dark themes, add **`window-theme = system`** to your configuration file.

#### Complete Configuration

Update your `~/.config/ghostty/config` file (or press `Cmd + ,` on macOS) with these two lines:

ini

```
theme = light:Builtin Solarized Light,dark:Ghostty Default Style Dark
window-theme = system

```



#### How It Works

* **`theme`:** Automatically swaps the terminal background and text colors between Solarized Light and Ghostty's default dark palette when your OS appearance changes.
* **`window-theme = system`:** Tells Ghostty to style the window decorations (title bar, tabs, and borders) using your OS's native light or dark appearance instead of trying to match the terminal's internal theme colors (`auto`).

Save the file and press **`Cmd + Shift + ,`** (macOS) or **`Ctrl + Shift + ,`** (Linux) to reload the configuration.

Are you running Ghostty on **macOS** or **Linux**, or would you like to customize **tab bar** and **window padding** settings next?

## theme "Builtin Solarized Light" not found, tried path "/home/fira/.config/ghostty/themes/Builtin Solarized Light" theme "Builtin Solarized Light" not found, tried path "/usr/share/ghostty/themes/Builtin Solarized Light"

theme "Builtin Solarized Light" not found, tried path "/home/fira/.config/ghostty/themes/Builtin Solarized Light" theme "Builtin Solarized Light" not found, tried path "/usr/share/ghostty/themes/Builtin Solarized Light"

12:03 AM

### theme "Builtin Solarized Light" not found, tried path "/home/fira/.config/ghostty/themes/Builtin Solarized Light" theme "Builtin Solarized Light" not found, tried path "/usr/share/ghostty/themes/Builtin Solarized Light"

The built-in theme name in newer versions of Ghostty is **`iTerm2 Solarized Light`** (rather than `Builtin Solarized Light`). [](https://github.com/ghostty-org/ghostty/discussions/7349)

#### Updated Configuration

Replace your `theme` line in `~/.config/ghostty/config` with:

ini

```
theme = light:iTerm2 Solarized Light,dark:Ghostty Default Style Dark
window-theme = system

```



#### Verify Installed Theme Names

If Ghostty reports any issue with either theme name on your specific version or Linux package, run this command in your terminal to print the exact names installed on your system: 

bash

```
ghostty +list-themes --plain | grep -iE "solarized|default"

```



_(Note: Some Linux distributions package Ghostty's themes separately or in a custom prefix. If that command returns nothing at all, `/usr/share/ghostty/themes` may be missing from your installation.)_ [](https://ghostty.org/docs/features/theme)

After saving, press **`Ctrl + Shift + ,`** to reload. 

Did **`iTerm2 Solarized Light`** load properly, or did **`ghostty +list-themes`** return a different name or empty list?