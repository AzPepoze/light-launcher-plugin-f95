# F95 Zone plugin for Light Launcher

Adds F95 Zone to Light Launcher. It finds the games you follow, checks them for new versions, and lists download links from file hosts such as Pixeldrain.

You need [Light Launcher](https://github.com/AzPepoze/light-launcher) first.

> [!NOTE]
> This is a small community plugin. It is not an F95 Zone product and is not affiliated with or endorsed by F95 Zone.

## Install

Light Launcher builds the plugin from this repository. The build needs [Bun](https://bun.sh) and Git. The Arch Linux package of Light Launcher installs both.

1. Run this command:
   ```sh
   light-launcher plugin install https://github.com/AzPepoze/light-launcher-plugin-f95 --allow-unsigned
   ```
2. In Light Launcher, open **Plugins** in the sidebar.
3. Open **F95 Zone** in the list and set up the account (see [Sign in](#sign-in)).

**Without the command:** download this repository (**Code**, then **Download ZIP**), unpack it, and drop the folder onto the Plugins page. Read the permissions, tick the box, then press **Build and install**.

> [!IMPORTANT]
> A plugin built from source shows an **Unsigned** badge. Building runs its code on your computer, so do it only from a source you trust.

**Update:** run this command. It builds the newest version. Your settings and sign-in are kept.

```sh
light-launcher plugin update f95 --allow-unsigned
```

If you installed by dropping the folder, download the repository again and drop the new folder.

## Sign in

Sign in with your own F95 Zone account. Most downloads and update checks need it.

1. Open [f95zone.to/login](https://f95zone.to/login/) in your normal browser. Log in and tick **Stay logged in**.
2. Press **F12** to open the developer tools. Open the **Storage** tab (Firefox) or the **Application** tab (Chrome, Edge). Under **Cookies**, click `https://f95zone.to`.
3. Find the row named `xf_user`. Double-click its **Value**, then copy it (**Ctrl+C**).
   No `xf_user` row? Log out, log in again with **Stay logged in** ticked, and check again.
4. In Light Launcher, open the plugin's **Account** tab. Paste the value in the box and press **Save**. A full `Cookie` header from the **Network** tab also works.
5. Check the status. It should change to **Signed in**. If it says **Expired**, repeat these steps.

> [!WARNING]
> The value gives full access to your F95 Zone account. Never share it. Log out of F95 Zone to end the session.

## Settings

Open the plugin and go to the **Settings** tab.

| Setting | Default | What it does |
|---|---|---|
| Preferred file hosts | empty | Lists these hosts first, in the order you set. Other links keep the thread's order |
| Preferred platform | `any` | Shows only links for `windows`, `linux` or `mac`. `any` shows all links |
| Save downloads into | `downloads` | Saves into the launcher's **downloads** folder, or its **games** folder (`games`) |
| Put each game in its own folder | on | Saves each game in a folder named after its title |
| Unpack the archive after download | off | Unpacks the archive into the games folder after the download |
| Delete the archive after install | off | Removes the archive after a good unpack. Only works when unpacking is on. Advanced |
| Update check interval (hours) | `0` | The least time between update checks of one game. `0` checks every time. Range 0 to 720 |
| Delay between requests (ms) | `0` | Extra wait between requests to any site. Range 0 to 10000 |
| Browser identity | Chrome 126 on Windows | The browser name sent to F95 Zone. Advanced |
| Browser assist | on | Opens a browser window for download steps that need you. When off, those downloads fail with a message |
| Verbose logging | off | Writes one debug line per request: host name, status and time. No file paths |
| Page dump folder | empty | Saves pages that fail to read as `.html` files in this folder. Empty turns it off. Advanced |

> [!TIP]
> Hosts you can rank: `pixeldrain`, `mediafire`, `workupload`, `datanodes`, `krakenfiles`, `buzzheavier`, `mixdrop`, `mega`.

- Download settings apply to the next download. Other settings apply after the plugin restarts.
- An update check that is skipped by the interval reports no update. The timer restarts when the plugin restarts.
- Links with an unknown platform are always shown.
- A saved page can contain your account name. Turn on the page dump only when you report a problem.

## What it can and cannot do

| It can | It cannot |
|---|---|
| Sign in with your own account | Solve or skip CAPTCHAs |
| Read the thread pages of the games you add | Use other people's accounts |
| Check those threads for a new version | Get around paywalls or access limits |
| List the download links a thread shows | Save into any folder you pick. It uses only the launcher's downloads or games folder |
| Open a browser window for a host step that needs you | Click or fill in host pages for you |
| Unpack into the games folder, if you turn it on | Choose patch, extras or pre-release links. These options are not in the plugin |

> [!IMPORTANT]
> - Use the plugin only with an account you own.
> - Download only content you have the right to get.
> - F95 Zone may not allow automated tools.

Some file hosts ask for a timer, a login, a captcha or a button before the file. The plugin does not do those steps. It opens the page in a window, you do the step, and the launcher catches the download.

The plugin asks for these permissions:

| Permission | Why |
|---|---|
| `network` | Reads F95 Zone and the supported file hosts |
| `fs` `$GAMES` | Saves into the games folder, or unpacks there |
| `secrets` | Stores your F95 Zone sign-in value |
| `browser` | Opens the browser window for host steps |

## Help

- Found a bug or a broken site page? Open an [issue](https://github.com/AzPepoze/light-launcher-plugin-f95/issues). Include the plugin version and what you did. Turn on **Verbose logging** first to add useful detail.

## More

| Topic | Link |
|---|---|
| How plugins work in Light Launcher | [Plugins guide](https://github.com/AzPepoze/light-launcher/blob/main/docs/plugins.md) |
| Build and test (contributors) | [docs/contributing.md](docs/contributing.md) |
| Plugin SDK (for plugin authors) | [light-launcher-plugin-sdk](https://github.com/AzPepoze/light-launcher-plugin-sdk) |
