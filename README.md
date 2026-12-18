# DeepSeek Web entry

Adds a **DeepSeek Web** button to the DSH session header. Clicking it opens
<https://chat.deepseek.com/> in a Browser tab in the right sidebar.

English | [中文](README.zh.md)

## Install

1. Clone this repository (or download and extract its ZIP).
2. In DSH, open **Plugins → Add plugin** and select the `dsh-deepseek-web-entry` folder.
3. Enable **DeepSeek Web entry** if it is not already enabled.

The bundle targets DSH `^0.3.0-rc.3`. It needs the built-in right-sidebar
Browser, which is available by default in DSH Desktop.

## Use

1. Open a DSH session.
2. Click **DeepSeek Web** beside the session title (it appears as
   **DeepSeek 网页版** when the interface language is Chinese).
3. Sign in to the website if prompted and chat as usual.

## Scope and limits

- This is only a shortcut to the website. It does not send prompts, read the
  page, change the selected model, or add anything to the DSH conversation.
  The current DSH conversation still uses its existing provider and model.
- Opening the website does not count toward DSH/API usage, but the website uses
  its own DeepSeek account, quota and limits. Those limits are governed by
  DeepSeek, not by this plugin.
- The conversation stays in the website and is not part of DSH history.
- Clicking the entry again in the same Session returns to the page it already
  opened for that Session instead of creating a duplicate tab. A different
  Session has its own tab. (This tab is transient: reloading the DSH page closes
  it; click the entry again to reopen it.)
- The entry needs a session header and the right-sidebar Browser tab. If the
  Browser tab type is unavailable, the click falls back to the system browser.
- The page runs in the right-sidebar Browser's isolated webview. Its login state
  is owned by that Browser, not by this plugin. Cookies and web storage may not
  survive an application restart, in which case you sign in again.
- On first open the website may show its own “使用环境异常” notice inside the
  sidebar webview. Close that notice to reach the login page.
- Turning the plugin off removes the button. It adds no tools, prompt sections,
  session events, or network requests of its own.

## License

[MIT](LICENSE)
