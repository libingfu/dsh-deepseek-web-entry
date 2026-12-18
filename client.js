window.__ModuleLoader__.load({
  id: 'dsh-deepseek-web-entry',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'deepseekWebEntry'
    const DEEPSEEK_WEB_URL = 'https://chat.deepseek.com/'
    const STYLE_ATTR = 'data-dsh-deepseek-web-entry'

    const zh = {
      label: 'DeepSeek 网页版',
      hint: '在右侧边栏中打开 chat.deepseek.com。使用网页版账号；不调用当前 DSH 模型，也不计入 API 用量。',
    }
    const en = {
      label: 'DeepSeek Web',
      hint: 'Open chat.deepseek.com in the right sidebar. Uses your web account; does not call the current DSH model or count toward API usage.',
    }

    const CSS = `
      [${STYLE_ATTR}] {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        box-sizing: border-box;
        height: 28px;
        padding: 0 8px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        white-space: nowrap;
        cursor: pointer;
      }
      [${STYLE_ATTR}]:hover {
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
      }
      [${STYLE_ATTR}]:active {
        background: var(--dsw-alias-bg-layer-2);
        border-color: var(--dsw-alias-border-l2);
      }
      [${STYLE_ATTR}]:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      [${STYLE_ATTR}] svg {
        flex: none;
      }
      @container (max-width: 600px) {
        [${STYLE_ATTR}] .dsw-web-entry-label {
          display: none;
        }
        [${STYLE_ATTR}] {
          padding: 0 6px;
        }
      }
    `

    function DeepSeekWebIcon() {
      return h(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: 16,
          height: 16,
          fill: 'none',
          'aria-hidden': true,
          focusable: false,
        },
        h('path', {
          d: 'M3.25 5A2.25 2.25 0 0 1 5.5 2.75h9A2.25 2.25 0 0 1 16.75 5v6.5a2.25 2.25 0 0 1-2.25 2.25H9.1l-3.4 2.8c-.56.46-1.4.06-1.4-.66v-2.15A2.25 2.25 0 0 1 3.25 11.5z',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinejoin: 'round',
        }),
        h('circle', { cx: 7.2, cy: 8.25, r: 1, fill: 'currentColor' }),
        h('circle', { cx: 10, cy: 8.25, r: 1, fill: 'currentColor' }),
        h('circle', { cx: 12.8, cy: 8.25, r: 1, fill: 'currentColor' }),
      )
    }

    function DeepSeekWebEntry({ t, open }) {
      return h(
        React.Fragment,
        null,
        h('style', { key: 'style' }, CSS),
        h(
          'button',
          {
            key: 'button',
            type: 'button',
            [STYLE_ATTR]: '',
            title: t('hint'),
            'aria-label': t('label'),
            onClick: open,
          },
          h(DeepSeekWebIcon),
          h('span', { className: 'dsw-web-entry-label' }, t('label')),
        ),
      )
    }

    const WEB_TAB_KEY = 'dsh-deepseek-web-entry'

    /** Find the Browser tab this entry opened for a Session. */
    function findOpenWebTab(sidebar, sessionId) {
      const source = sidebar.openTabs
      if (source === undefined || typeof source.getSnapshot !== 'function') return undefined
      const openTabs = source.getSnapshot()
      if (!Array.isArray(openTabs)) return undefined
      return openTabs.find((tab) => (
        tab.sessionId === sessionId
        && tab.kind === 'browser'
        && typeof tab.contentId === 'string'
        && tab.contentId.endsWith('/' + WEB_TAB_KEY)
      ))
    }

    /**
     * Open the site in the right-sidebar Browser tab when that tab type is
     * available; otherwise use the system browser instead of failing silently.
     * A keyed Browser tab gives the entry one stable tab per Session: a second
     * click returns to that tab instead of creating a duplicate.
     */
    function openDeepSeekWeb(ctx, sessionId) {
      const sidebar = ctx.get('sidebarRight')
      const tabs = ctx.get('sidebarRightTabs')
      const browserKind = tabs !== undefined && typeof tabs.get === 'function'
        ? tabs.get('browser')
        : undefined

      if (browserKind !== undefined && sidebar !== undefined) {
        if (typeof sidebar.openContent === 'function') {
          try {
            const existing = findOpenWebTab(sidebar, sessionId)
            if (existing !== undefined) {
              sidebar.focus(existing.tabId)
              if (
                typeof sidebar.isExpanded === 'function'
                && typeof sidebar.toggleExpanded === 'function'
                && !sidebar.isExpanded()
              ) {
                sidebar.toggleExpanded()
              }
              return
            }
            sidebar.openContent(
              'browser',
              { url: DEEPSEEK_WEB_URL },
              { key: WEB_TAB_KEY },
            )
            return
          } catch (error) {
            console.error('[deepseek-web-entry] Could not open the sidebar Browser tab.', error)
          }
        } else if (typeof sidebar.openTab === 'function') {
          try {
            sidebar.openTab('browser', { params: { url: DEEPSEEK_WEB_URL } })
            return
          } catch (error) {
            console.error('[deepseek-web-entry] Could not open the sidebar Browser tab.', error)
          }
        }
      }

      window.open(DEEPSEEK_WEB_URL, '_blank', 'noopener,noreferrer')
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, { zh, en }),
          'deepseek-web-entry: dictionaries',
        )

        ctx.slots.inject(
          'conversation.session.header.actions',
          () => ctx.slots.register(
            {
              name: 'conversation.session.header.actions',
              id: 'deepseek-web-entry',
              order: 45,
              locale: NS,
              inject: (sessionId) => ({ open: () => openDeepSeekWeb(ctx, sessionId) }),
            },
            DeepSeekWebEntry,
          ),
        )
      },
    }
  },
})
