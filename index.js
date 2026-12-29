import { randomUUID } from 'node:crypto'

export const name = 'dsh-plugin-update-assistant'

const BOOT_KEY = Symbol.for('dsh-plugin-update-assistant/host-boot')
const BOOT_ROUTE = '/api/dsh-plugin-update-assistant/boot'

function currentHostBoot() {
  let boot = globalThis[BOOT_KEY]
  if (!boot || typeof boot.id !== 'string' || boot.id.length === 0) {
    boot = { id: `${Date.now().toString(36)}-${randomUUID()}`, startedAt: Date.now() }
    globalThis[BOOT_KEY] = boot
  }
  return boot
}

export function apply(ctx) {
  const boot = currentHostBoot()
  // The browser keeps restart reminders against this process-local token, so a
  // page reload retains them while a Host restart discards them.
  ctx.inject(['connection'], (scope) => {
    scope.effect(() => scope.connection.fetch.register({
      path: BOOT_ROUTE,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: () => new Response(JSON.stringify({ bootId: boot.id, startedAt: boot.startedAt }), {
        status: 200,
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
        },
      }),
    }), 'dsh-plugin-update-assistant: host boot marker')
  })
}
