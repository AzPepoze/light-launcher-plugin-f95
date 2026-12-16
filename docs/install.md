[Back to README](../README.md)

# Install and sign in

## What you need

| Item | Why |
|---|---|
| The plugin binary for your system | Runs the plugin |
| `plugin.json` | Tells the launcher what the plugin is and what it may access |
| An F95 Zone account | Needed for threads that require a login |

## Folder layout

The paths in `plugin.json` are relative to the plugin folder.

```
f95/
├── plugin.json
└── bin/
    ├── linux-x64/f95
    └── windows-x64/f95.exe
```

## Sign in

The plugin needs your session cookie from F95 Zone. The plugin checks it and saves it in the launcher's secret store.

1. Open [f95zone.to/login](https://f95zone.to/login/) in your normal browser and log in to your account.
2. Press **F12** to open the developer tools. Open the **Network** tab, then reload the page (**F5**).
3. Click the first request named `f95zone.to`. Under **Request Headers**, find **Cookie** and copy its whole value.
4. Paste the value in the box in the plugin's **Account** tab and press **Save**.
5. Check the status. It should change to **Signed in**. If it later says **Expired**, do these steps again. Never share this value: anyone who has it is logged in as you.

> [!WARNING]
> The cookie gives full access to your account. Do not share it. Sign out of F95 Zone to end the session.

## Check the sign in

Ask the plugin for `source.authStatus`. See [protocol.md](protocol.md#requests-from-the-launcher).

| Status | Meaning |
|---|---|
| `ok` | Signed in. The `user` field has the account name. |
| `unconfigured` | No cookie saved yet. |
| `expired` | The cookie no longer works. Sign in again. |
| `error` | The site could not be reached, or it refused the request. |
