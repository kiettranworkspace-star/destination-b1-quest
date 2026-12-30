// HiNo English — Unified Document Click & Action Event Router (v219)
// Consolidates 15 separate document.addEventListener('click') listeners into ONE dispatcher.

const orderedClickHandlers = [];
const namedActionHandlers = new Map();
let routerMounted = false;

function ensureRouterMounted() {
  if (routerMounted || typeof document === 'undefined') return;
  routerMounted = true;
  document.addEventListener('click', (ev) => {
    // 1. Declarative data-action routing for modular buttons
    const actionEl = ev?.target?.closest?.('[data-action]');
    if (actionEl) {
      const actionName = actionEl.getAttribute('data-action');
      const fn = actionName ? namedActionHandlers.get(actionName) : null;
      if (fn) {
        try {
          const out = fn(ev, actionEl);
          if (out && typeof out.catch === 'function') {
            out.catch(err => globalThis.__hinoDiag?.('event-router:action', err, actionName));
          }
        } catch (err) {
          globalThis.__hinoDiag?.('event-router:action', err, actionName);
        }
      }
    }

    // 2. Ordered legacy/feature click handlers (exact original registration sequence)
    for (let i = 0; i < orderedClickHandlers.length; i++) {
      try {
        const res = orderedClickHandlers[i](ev);
        if (res && typeof res.catch === 'function') {
          res.catch(err => globalThis.__hinoDiag?.('event-router:click', err, `handler#${i}`));
        }
      } catch (err) {
        globalThis.__hinoDiag?.('event-router:click', err, `handler#${i}`);
      }
    }
  });
}

export function registerDocClick(handler) {
  if (typeof handler !== 'function') return;
  ensureRouterMounted();
  orderedClickHandlers.push(handler);
}

export function registerAction(actionName, handler) {
  if (!actionName || typeof handler !== 'function') return;
  ensureRouterMounted();
  namedActionHandlers.set(String(actionName), handler);
}

export function getRegisteredClickHandlerCount() {
  return orderedClickHandlers.length;
}
