window.__ModuleLoader__.load({
  id: 'dsh-plugin-update-assistant',
  factory(require) {
    const React = require('react')
    const ReactDOM = (() => {
      try { return require('react-dom') } catch { return undefined }
    })()
    const h = React.createElement
    const createPortal = typeof ReactDOM?.createPortal === 'function'
      ? ReactDOM.createPortal
      : (children) => children

    const NS = 'dshPluginUpdateAssistant'

    const DICT = {
      zh: {
        checkingStart: '正在检查更新…',
        checkingProgress: '正在检查更新 {done}/{total}',
        checkingShort: '检查中…',
        updatingShort: '更新中…',
        updatingProgress: '更新中 {current}/{total}',
        statusAvailable: '{count} 个插件可更新',
        statusAvailablePartial: '{available} 个可更新 · {failed} 个检查失败',
        statusAllCurrent: '所有插件均为最新版本',
        statusNoInstallable: '没有可安装的更新',
        statusNoCandidates: '没有需要检查的第三方插件',
        statusSomeFailed: '{failed} 个插件检查失败',
        statusAllFailed: '更新检查失败',
        statusUpdating: '正在更新…',
        statusRestart: '{count} 个更新将在重启 DSH 后生效',
        statusAvailableRestart: '{available} 个可更新 · {restart} 个待重启',
        updateAll: '一键更新全部',
        updateAllCount: '一键更新全部 ({count})',
        update: '更新',
        updated: '已更新',
        restartShort: '需重启',
        updateTo: '更新到 {version}',
        updatePluginAria: '将 {name} 更新到 {version}',
        updateAllAria: '一键更新全部 {count} 个可更新插件',
        noUpdatesTitle: '当前没有可更新的插件',
        checkingTitle: '正在检查更新',
        checkFailedTitle: '更新检查失败：{reason}',
        currentTitle: '当前已是最新可用版本',
        noticeUpdates: '发现 {count} 个插件可以更新',
        noticeUpdatesPartial: '发现 {count} 个插件可以更新，另有 {failed} 个检查失败',
        noticeCheckFailed: '检查插件更新失败：{reason}',
        viewPlugins: '查看更新',
        dismiss: '关闭通知',
        workingSingle: '正在更新 {name}：{from} → {to}',
        workingBatch: '正在更新 {current}/{total}：{name}',
        singleSuccess: '{name} 已更新到 {version}',
        singleRestart: '{name} 已更新到 {version}，重启 DSH 后生效',
        singleFailed: '{name} 更新失败：{reason}',
        singlePendingBuilds: '{name} 的新版本需要批准构建脚本，请在插件详情中手动处理',
        batchSuccess: '更新完成：{count} 个插件已更新',
        batchSuccessRestart: '更新完成：{count} 个插件已更新，其中 {restart} 个将在重启 DSH 后生效',
        batchPartial: '更新结束：{ok} 个成功，{failed} 个失败（{names}）',
        batchAllFailed: '更新失败：{failed} 个插件均未能更新。{name}：{reason}',
        batchAllFailedPending: '更新失败：{failed} 个插件均未能更新。{name} 的新版本需要批准构建脚本',
        batchEmpty: '没有可更新的插件',
        reasonUnknown: '未知错误',
        tabLabel: '插件更新',
        tabTitle: '插件更新',
        tabSubtitle: '检查并更新从 npm 安装的第三方插件；更新由 DSH 内置插件管理器执行。',
        openPlugin: '打开 {name} 的详情',
        rowAvailable: '可更新到 {version}',
        rowCurrent: '已是最新版本',
        rowNoCompatible: '没有兼容当前 DSH 的更新',
        rowUpdated: '已更新到 {version}',
        rowRestartPending: '已更新到 {version}，重启 DSH 后生效',
        rowCheckFailed: '检查失败：{reason}',
        rowFailed: '更新失败：{reason}',
        rowPendingBuilds: '需要批准构建脚本，请在插件详情中手动处理',
      },
      en: {
        checkingStart: 'Checking for updates…',
        checkingProgress: 'Checking for updates {done}/{total}',
        checkingShort: 'Checking…',
        updatingShort: 'Updating…',
        updatingProgress: 'Updating {current}/{total}',
        statusAvailable: '{count} updates available',
        statusAvailablePartial: '{available} updates · {failed} checks failed',
        statusAllCurrent: 'All plugins are up to date',
        statusNoInstallable: 'No installable updates',
        statusNoCandidates: 'No third-party plugins to check',
        statusSomeFailed: '{failed} checks failed',
        statusAllFailed: 'Update check failed',
        statusUpdating: 'Updating…',
        statusRestart: '{count} updates will take effect after DSH restarts',
        statusAvailableRestart: '{available} updates · {restart} waiting for restart',
        updateAll: 'Update all',
        updateAllCount: 'Update all ({count})',
        update: 'Update',
        updated: 'Updated',
        restartShort: 'Restart',
        updateTo: 'Update to {version}',
        updatePluginAria: 'Update {name} to {version}',
        updateAllAria: 'Update all {count} plugins with available updates',
        noUpdatesTitle: 'No updates available',
        checkingTitle: 'Checking for updates',
        checkFailedTitle: 'Update check failed: {reason}',
        currentTitle: 'The newest installable version is already installed',
        noticeUpdates: '{count} plugin updates available',
        noticeUpdatesPartial: '{count} plugin updates available, and {failed} checks failed',
        noticeCheckFailed: 'Could not check plugin updates: {reason}',
        viewPlugins: 'View updates',
        dismiss: 'Dismiss notification',
        workingSingle: 'Updating {name}: {from} → {to}',
        workingBatch: 'Updating {current}/{total}: {name}',
        singleSuccess: '{name} updated to {version}',
        singleRestart: '{name} updated to {version}. Restart DSH to apply it',
        singleFailed: 'Failed to update {name}: {reason}',
        singlePendingBuilds: 'The new version of {name} needs build-script approval. Update it from its plugin details page',
        batchSuccess: 'Updates finished: {count} plugins updated',
        batchSuccessRestart: 'Updates finished: {count} plugins updated; {restart} will apply after DSH restarts',
        batchPartial: 'Updates finished: {ok} succeeded, {failed} failed ({names})',
        batchAllFailed: 'Update failed: none of the {failed} plugins could be updated. {name}: {reason}',
        batchAllFailedPending: 'Update failed: none of the {failed} plugins could be updated. The new version of {name} needs build-script approval',
        batchEmpty: 'There are no plugins to update',
        reasonUnknown: 'Unknown error',
        tabLabel: 'Plugin updates',
        tabTitle: 'Plugin updates',
        tabSubtitle: 'Check for and update third-party plugins installed from npm. DSH’s built-in plugin manager performs each update.',
        openPlugin: 'Open details for {name}',
        rowAvailable: 'Update to {version} available',
        rowCurrent: 'Up to date',
        rowNoCompatible: 'No update compatible with this DSH version',
        rowUpdated: 'Updated to {version}',
        rowRestartPending: 'Updated to {version}. Restart DSH to apply it',
        rowCheckFailed: 'Check failed: {reason}',
        rowFailed: 'Update failed: {reason}',
        rowPendingBuilds: 'Build-script approval required; update it from the plugin details page',
      },
    }

    const PLUGIN_ID = 'dsh-plugin-update-assistant'

    function createInitialState() {
      return {
        phase: 'idle',
        entries: {},
        progress: null,
        checkedAt: null,
        listError: null,
        activeUpdate: null,
        batch: null,
        restartPending: {},
        notice: null,
      }
    }

    function isUpdateCandidate(version) {
      return Boolean(version)
        && version.bundle === true
        && version.incompatible === undefined
        && version.deprecated === undefined
        && version.prerelease !== true
    }

    function registryCandidates(bundles) {
      if (!Array.isArray(bundles)) return []
      return bundles.filter(pkg => pkg !== null && typeof pkg === 'object'
        && typeof pkg.name === 'string' && pkg.name.length > 0
        && pkg.installed === true
        && pkg.update === 'registry'
        && pkg.removable === true
        && pkg.availability !== 'installation'
        && typeof pkg.version === 'string' && pkg.version.length > 0)
    }

    function cleanText(value, max = 220) {
      let text = String(value ?? '').replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g, '').replace(/\s+/g, ' ').trim()
      if (!text) return ''
      if (text.length > max) text = `${text.slice(0, max - 1)}…`
      return text
    }

    function messageOf(error, fallback = '') {
      if (error === null || error === undefined) return fallback
      if (typeof error === 'string') return cleanText(error) || fallback
      return cleanText(error.message ?? error.diagnostic ?? error.code ?? '', fallback) || fallback
    }

    function failureReason(change) {
      const error = change?.error
      if (error?.code === 'incompatible-version') {
        const named = Array.isArray(error.incompatible)
          ? error.incompatible.map(item => `${item.name}@${item.version}`).join(', ')
          : ''
        if (named) return cleanText(`incompatible version: ${named}`)
      }
      return cleanText(error?.diagnostic ?? error?.message ?? error?.code ?? '', 220)
    }

    function newRequestId() {
      try {
        if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') {
          return `updater-${globalThis.crypto.randomUUID()}`
        }
      } catch {}
      return `updater-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
    }

    function createController(ctx) {
      let state = createInitialState()
      const listeners = new Set()
      let disposed = false
      let checking = null
      let rerunRequested = false
      let rescanTimer = null
      let noticeSeq = 0

      const store = {
        getSnapshot: () => state,
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
      }

      function publish(patch) {
        if (disposed) return
        state = { ...state, ...patch }
        for (const listener of [...listeners]) {
          try { listener() } catch {}
        }
      }

      function setNotice(next) {
        noticeSeq += 1
        publish({ notice: { ...next, id: noticeSeq } })
      }

      function dismissNotice(id) {
        if (state.notice && state.notice.id === id) publish({ notice: null })
      }

      function findUpdateButton(name) {
        if (typeof document === 'undefined') return null
        for (const button of document.querySelectorAll('[data-dsh-update-assistant-action="update-one"]')) {
          if (button.getAttribute('data-package') === name) return button
        }
        return null
      }

      function focusUpdateButton(name) {
        if (typeof document === 'undefined' || typeof requestAnimationFrame !== 'function') return
        let frames = 0
        const locate = () => {
          if (disposed) return
          const target = findUpdateButton(name)
          if (!target) {
            if (frames++ < 60) requestAnimationFrame(locate)
            return
          }
          const reduceMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
          target.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
          let focusAttempts = 0
          const focus = () => {
            if (disposed) return
            const button = findUpdateButton(name)
            if (button && !button.disabled) {
              button.focus({ preventScroll: true })
              return
            }
            if (focusAttempts++ < 30) requestAnimationFrame(focus)
          }
          requestAnimationFrame(focus)
        }
        requestAnimationFrame(locate)
      }

      function openPlugins() {
        const notice = state.notice
        const first = Object.values(state.entries).find(entry => entry.status === 'available')
        try {
          const navigation = typeof ctx.get === 'function' ? ctx.get('pluginNavigation') : ctx.pluginNavigation
          if (first && navigation && typeof navigation.openBundle === 'function') navigation.openBundle(first.name)
          else if (navigation && typeof navigation.openList === 'function') navigation.openList()
        } catch {}
        if (first) focusUpdateButton(first.name)
        if (notice && (notice.kind === 'updates' || notice.kind === 'check-failed')) dismissNotice(notice.id)
      }

      function isBusy() {
        return state.activeUpdate !== null || state.batch !== null
      }

      async function checkOne(candidate) {
        const pendingRestart = state.restartPending[candidate.name]
        const base = {
          name: candidate.name,
          installedVersion: candidate.version,
          status: pendingRestart ? 'restart-pending' : 'checking',
          targetVersion: null,
          registry: null,
          error: null,
          pendingBuilds: false,
          updatedTo: null,
          restart: Boolean(pendingRestart),
          restartTo: pendingRestart?.version ?? null,
        }
        let answer
        try {
          answer = await ctx.remote.pluginManager.listVersions(candidate.name, {})
        } catch (error) {
          return { ...base, status: 'check-failed', error: messageOf(error, 'network error') }
        }
        if (!answer || answer.ok !== true) {
          return { ...base, status: 'check-failed', error: messageOf(answer?.error, 'network error') }
        }
        const list = answer.value
        if (!list || list.status !== 'listed') {
          return { ...base, status: 'check-failed', error: cleanText(list?.reason ?? list?.problem ?? '', 180) }
        }
        const versions = Array.isArray(list.versions) ? list.versions : []
        const target = versions.find(isUpdateCandidate)
        const registry = list.registry ?? null
        if (target) {
          return {
            ...base,
            status: 'available',
            installedVersion: list.installed ?? candidate.version,
            targetVersion: target.version,
            registry,
          }
        }
        return {
          ...base,
          status: pendingRestart ? 'restart-pending' : versions.length > 0 ? 'no-compatible' : 'up-to-date',
          installedVersion: list.installed ?? candidate.version,
          registry,
        }
      }

      async function runCheck(announce) {
        publish({ phase: 'checking', progress: { done: 0, total: 0 }, listError: null })
        let bundlesAnswer
        try {
          bundlesAnswer = await ctx.remote.pluginManager.listBundles({})
        } catch (error) {
          bundlesAnswer = { ok: false, error: { message: messageOf(error, 'network error') } }
        }
        if (disposed) return
        if (!bundlesAnswer || bundlesAnswer.ok !== true) {
          const reason = messageOf(bundlesAnswer?.error, 'network error')
          publish({ phase: 'failed', entries: {}, progress: null, listError: reason, checkedAt: Date.now() })
          if (announce) setNotice({ kind: 'check-failed', reason })
          return
        }

        const candidates = registryCandidates(bundlesAnswer.value)
        const nextPending = { ...state.restartPending }
        let pendingChanged = false
        for (const [name, pending] of Object.entries(nextPending)) {
          const installed = candidates.find(candidate => candidate.name === name)
          if (!installed || installed.version !== pending.version) {
            delete nextPending[name]
            pendingChanged = true
          }
        }
        if (pendingChanged) publish({ restartPending: nextPending })
        const initial = {}
        for (const candidate of candidates) {
          const pendingRestart = state.restartPending[candidate.name]
          initial[candidate.name] = {
            name: candidate.name,
            installedVersion: candidate.version,
            status: pendingRestart ? 'restart-pending' : 'checking',
            targetVersion: null,
            registry: null,
            error: null,
            pendingBuilds: false,
            updatedTo: null,
            restart: Boolean(pendingRestart),
            restartTo: pendingRestart?.version ?? null,
          }
        }
        publish({ entries: initial, progress: { done: 0, total: candidates.length } })
        if (candidates.length === 0) {
          publish({ phase: 'ready', progress: null, checkedAt: Date.now(), listError: null })
          return
        }

        let cursor = 0
        let done = 0
        const concurrency = Math.min(3, candidates.length)
        async function worker() {
          while (!disposed) {
            const index = cursor
            cursor += 1
            const candidate = candidates[index]
            if (!candidate) return
            const result = await checkOne(candidate)
            if (disposed) return
            const pendingRestart = state.restartPending[result.name]
            const settled = pendingRestart && result.status !== 'available'
              ? { ...result, status: 'restart-pending', restartTo: pendingRestart.version, restart: true }
              : result
            done += 1
            publish({
              entries: { ...state.entries, [settled.name]: settled },
              progress: { done, total: candidates.length },
            })
          }
        }
        await Promise.all(Array.from({ length: concurrency }, () => worker()))
        if (disposed) return

        const entries = Object.values(state.entries)
        const available = entries.filter(entry => entry.status === 'available')
        const failed = entries.filter(entry => entry.status === 'check-failed')
        publish({ phase: 'ready', progress: null, checkedAt: Date.now(), listError: null })
        if (announce) {
          if (available.length > 0) {
            setNotice({ kind: 'updates', count: available.length, failed: failed.length })
          } else if (failed.length > 0) {
            setNotice({ kind: 'check-failed', reason: failed[0].error || '' })
          }
        }
      }

      function checkAll(options = {}) {
        if (disposed) return Promise.resolve()
        if (isBusy()) return Promise.resolve()
        if (checking !== null) {
          rerunRequested = true
          return checking
        }
        const announce = options.announce === true
        checking = runCheck(announce).catch(error => {
          if (disposed) return
          const reason = messageOf(error, 'unknown error')
          publish({ phase: 'failed', progress: null, listError: reason })
          if (announce) setNotice({ kind: 'check-failed', reason })
        }).finally(() => {
          checking = null
          if (rerunRequested && !disposed && !isBusy()) {
            rerunRequested = false
            scheduleRescan(100)
          }
        })
        return checking
      }

      function scheduleRescan(delay = 300) {
        if (disposed) return
        if (rescanTimer !== null) clearTimeout(rescanTimer)
        rescanTimer = setTimeout(() => {
          rescanTimer = null
          if (disposed) return
          if (isBusy()) return
          void checkAll({ announce: false })
        }, delay)
      }

      function onManagerChanged() {
        if (disposed || isBusy()) return
        scheduleRescan(600)
      }

      function patchEntry(name, patch) {
        const existing = state.entries[name]
        if (!existing) return
        publish({ entries: { ...state.entries, [name]: { ...existing, ...patch } } })
      }

      async function runUpdate(name) {
        const entry = state.entries[name]
        if (!entry || entry.status !== 'available' || !entry.targetVersion || state.activeUpdate !== null) return null
        const from = entry.installedVersion
        const to = entry.targetVersion
        const registry = entry.registry
        const requestId = newRequestId()
        const batch = state.batch
        if (batch) {
          const current = Math.min(batch.completed + 1, batch.total)
          publish({ activeUpdate: { name, from, to, requestId }, batch: { ...batch, current: name } })
          setNotice({ kind: 'batch-progress', name, from, to, current, total: batch.total, completed: batch.completed })
        } else {
          publish({ activeUpdate: { name, from, to, requestId } })
          setNotice({ kind: 'update-progress', name, from, to })
        }
        patchEntry(name, { status: 'updating', error: null, pendingBuilds: false })

        let answer
        try {
          answer = await ctx.remote.pluginManager.updateBundle(name, to, { registry, requestId })
        } catch (error) {
          answer = { ok: false, error: { message: messageOf(error, 'network error') } }
        }
        if (disposed) return null

        let outcome
        if (!answer || answer.ok !== true) {
          outcome = { ok: false, reason: messageOf(answer?.error, 'unknown error'), pendingBuilds: false }
        } else {
          const result = answer.value
          const change = result?.result
          const unsuccessful = !result || result.step === 'check' || result.step === 'remove'
            || !change || change.application === 'failed' || change.application === 'cancelled'
          if (unsuccessful) {
            outcome = {
              ok: false,
              reason: failureReason(change) || messageOf(answer.error, ''),
              pendingBuilds: result?.step === 'install' && Array.isArray(change?.pendingBuilds) && change.pendingBuilds.length > 0,
            }
          } else {
            outcome = { ok: true, from, to, restart: change.application === 'restart-required' }
          }
        }

        if (outcome.ok) {
          const nextPending = { ...state.restartPending }
          if (outcome.restart) nextPending[name] = { version: outcome.to }
          else delete nextPending[name]
          publish({ restartPending: nextPending })
          patchEntry(name, { status: 'updated', targetVersion: null, updatedTo: outcome.to, restart: outcome.restart, restartTo: outcome.restart ? outcome.to : null, error: null, pendingBuilds: false })
        } else {
          patchEntry(name, { status: 'failed', error: outcome.reason, pendingBuilds: outcome.pendingBuilds })
        }

        if (batch) {
          const nextBatch = {
            ...state.batch,
            completed: batch.completed + 1,
            succeeded: batch.succeeded + (outcome.ok ? 1 : 0),
            failed: batch.failed + (outcome.ok ? 0 : 1),
            restart: batch.restart + (outcome.ok && outcome.restart ? 1 : 0),
            failures: outcome.ok ? batch.failures : [...batch.failures, { name, reason: outcome.reason, pendingBuilds: outcome.pendingBuilds }],
            current: null,
          }
          publish({ activeUpdate: null, batch: nextBatch })
        } else {
          publish({ activeUpdate: null })
          if (outcome.ok && outcome.restart) {
            setNotice({ kind: 'update-restart', name, to: outcome.to })
          } else if (outcome.ok) {
            setNotice({ kind: 'update-success', name, to: outcome.to })
          } else {
            setNotice({ kind: 'update-failed', name, reason: outcome.reason, pendingBuilds: outcome.pendingBuilds })
          }
          scheduleRescan(250)
        }
        return outcome
      }

      async function updateOne(name) {
        if (disposed || isBusy() || state.phase === 'checking' || state.phase === 'idle') return
        const entry = state.entries[name]
        if (!entry || entry.status !== 'available' || !entry.targetVersion) return
        await runUpdate(name)
      }

      async function updateAll() {
        if (disposed || isBusy() || state.phase !== 'ready') return
        const targets = Object.values(state.entries)
          .filter(entry => entry.status === 'available' && entry.targetVersion)
          .map(entry => entry.name)
        if (targets.length === 0) {
          setNotice({ kind: 'batch-empty' })
          return
        }
        publish({ batch: { total: targets.length, completed: 0, succeeded: 0, failed: 0, restart: 0, failures: [], current: null } })
        for (const name of targets) {
          if (disposed) return
          await runUpdate(name)
        }
        if (disposed) return
        const batch = state.batch
        if (!batch) return
        publish({ batch: null, activeUpdate: null })
        if (batch.failed === 0) {
          if (batch.restart > 0) setNotice({ kind: 'batch-success-restart', count: batch.succeeded, restart: batch.restart })
          else setNotice({ kind: 'batch-success', count: batch.succeeded })
        } else if (batch.succeeded === 0) {
          const first = batch.failures[0]
          setNotice({ kind: 'batch-failed', failed: batch.failed, name: first?.name ?? '', reason: first?.reason ?? '', pendingBuilds: first?.pendingBuilds === true })
        } else {
          setNotice({ kind: 'batch-partial', ok: batch.succeeded, failed: batch.failed, names: batch.failures.map(item => item.name).join(', ') })
        }
        scheduleRescan(300)
      }

      function dispose() {
        disposed = true
        if (rescanTimer !== null) {
          clearTimeout(rescanTimer)
          rescanTimer = null
        }
      }

      return {
        store,
        start() { return checkAll({ announce: true }) },
        onManagerChanged,
        updateOne,
        updateAll,
        dismissNotice,
        openPlugins,
        dispose,
      }
    }

    const STYLE = `
.du-root, .du-portal { font-family: inherit; }
.du-status { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
.du-status[data-tone='info'] { color: var(--dsw-alias-state-business-primary); }
.du-status[data-tone='warning'] { color: var(--dsw-alias-state-warn-primary); }
.du-status[data-tone='error'] { color: var(--dsw-alias-state-error-primary); }
.du-tab { box-sizing: border-box; width: 100%; max-width: 960px; margin: 0 auto; padding: 24px 20px 40px; color: var(--dsw-alias-label-primary); }
.du-tab-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 16px; }
.du-tab-heading { min-width: 0; }
.du-tab-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 600; }
.du-tab-desc { margin: 4px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-tertiary); }
.du-tab-actions { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px 10px; margin-left: auto; }
.du-tab-note { margin: 12px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere; }
.du-tab-list { list-style: none; display: flex; flex-direction: column; gap: 8px; margin: 18px 0 0; padding: 0; }
.du-tab-row { display: flex; align-items: center; gap: 12px; min-width: 0; padding: 12px 14px; border-radius: var(--dsw-radius-md, 8px); background: color-mix(in srgb, var(--dsw-alias-label-primary, #111) 5%, transparent); box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l3, transparent); }
.du-tab-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1 1 auto; }
.du-link { align-self: flex-start; max-width: 100%; padding: 0; border: 0; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; font-weight: 500; line-height: 22px; text-align: left; overflow-wrap: anywhere; cursor: pointer; }
.du-link:hover { text-decoration: underline; text-underline-offset: 3px; }
.du-link:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; border-radius: 3px; }
.du-tab-name { font-size: 14px; font-weight: 500; line-height: 22px; overflow-wrap: anywhere; }
.du-tab-meta { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere; }
.du-tab-row[data-state='available'] .du-tab-meta { color: var(--dsw-alias-state-business-primary); }
.du-tab-row[data-state='failed'] .du-tab-meta, .du-tab-row[data-state='check-failed'] .du-tab-meta { color: var(--dsw-alias-state-error-primary); }
.du-tab-row[data-state='restart-pending'] .du-tab-meta { color: var(--dsw-alias-state-warn-primary); }
.du-btn { position: relative; overflow: hidden; box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: none; border: none; background: transparent; color: var(--dsw-alias-label-primary); font-family: inherit; font-weight: 500; white-space: nowrap; cursor: pointer; transition: background-color 120ms ease, opacity 120ms ease; }
.du-btn:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
.du-btn:disabled { cursor: not-allowed; opacity: 0.4; }
.du-btn[data-busy='true']:disabled { cursor: progress; opacity: 0.72; }
.du-btn--all { height: 32px; padding: 0 12px; border-radius: var(--dsw-radius-md); font-size: 13px; line-height: 20px; }
.du-btn--card { height: 28px; padding: 0 10px; border-radius: var(--dsw-radius-sm); font-size: 12px; line-height: 18px; }
.du-btn--primary { background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-foreground); }
.du-btn--outline { background: transparent; box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l3); }
@media (hover: hover) {
  .du-btn--primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
  .du-btn--outline:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
}
.du-btn--outline:active:not(:disabled) { background: var(--dsw-alias-interactive-bg-active); }
.du-btn[data-state='updated']:disabled { opacity: 1; color: var(--dsw-alias-state-success-primary); box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) color-mix(in srgb, var(--dsw-alias-state-success-primary) 35%, transparent); }
.du-btn[data-state='restart']:disabled { opacity: 1; color: var(--dsw-alias-state-warn-primary); box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) color-mix(in srgb, var(--dsw-alias-state-warn-primary) 40%, transparent); }
.du-btn-label, .du-btn-icon { position: relative; z-index: 1; display: inline-flex; align-items: center; }
.du-btn-icon { width: 12px; height: 12px; }
.du-btn-icon svg { width: 12px; height: 12px; display: block; }
.du-btn-track { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; overflow: hidden; background: color-mix(in srgb, currentColor 20%, transparent); pointer-events: none; }
.du-btn-fill { position: absolute; inset: 0 auto 0 0; display: block; background: currentColor; transition: width 240ms ease; }
.du-btn-fill[data-indeterminate='true'] { width: 36%; animation: du-indeterminate 1.25s ease-in-out infinite; }
.du-spinner { display: inline-block; box-sizing: border-box; width: 12px; height: 12px; flex: none; border-radius: 50%; border: 1.5px solid color-mix(in srgb, currentColor 28%, transparent); border-top-color: currentColor; animation: du-spin 0.8s linear infinite; }
.du-toast { position: fixed; top: 40px; left: 50%; z-index: 1100; box-sizing: border-box; display: flex; align-items: flex-start; gap: 10px; width: max-content; max-width: min(560px, calc(100vw - 48px)); padding: 12px 12px 12px 16px; border-radius: var(--dsw-radius-lg); background: var(--dsw-alias-toast-bg); color: var(--dsw-alias-toast-label); box-shadow: var(--dsw-shadow-lv3); font-size: 14px; line-height: 22px; transform: translateX(-50%); animation: du-toast-in 180ms ease-out; }
.du-toast-icon { display: grid; place-items: center; flex: none; height: 22px; color: var(--dsw-alias-state-warn-label); }
.du-toast-icon[data-tone='success'] { color: var(--dsw-alias-state-success-primary); }
.du-toast-icon[data-tone='error'] { color: var(--dsw-alias-state-error-primary); }
.du-toast-icon[data-tone='info'] { color: var(--dsw-alias-toast-action); }
.du-toast-body { display: flex; flex-direction: column; gap: 7px; min-width: 0; padding: 0 2px 0 0; }
.du-toast-line { min-width: 0; overflow-wrap: anywhere; }
.du-toast-action { display: inline; margin: 0 0 0 8px; padding: 0; border: 0; background: transparent; color: var(--dsw-alias-toast-action); font: inherit; font-weight: 500; cursor: pointer; }
.du-toast-action:hover { text-decoration: underline; text-underline-offset: 3px; }
.du-toast-close { flex: none; display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: var(--dsw-radius-sm); background: transparent; color: inherit; opacity: 0.68; cursor: pointer; }
.du-toast-close:hover { opacity: 1; }
.du-toast-action:focus-visible, .du-toast-close:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.du-toast-progress { position: relative; height: 3px; overflow: hidden; border-radius: 999px; background: color-mix(in srgb, currentColor 20%, transparent); }
.du-toast-progress > span { display: block; height: 100%; border-radius: inherit; background: var(--dsw-alias-toast-action); transition: width 240ms ease; }
.du-toast-progress > span[data-indeterminate='true'] { width: 34%; animation: du-indeterminate 1.25s ease-in-out infinite; }
@keyframes du-spin { to { transform: rotate(360deg); } }
@keyframes du-indeterminate { 0% { transform: translateX(-120%); } 100% { transform: translateX(330%); } }
@keyframes du-toast-in { from { opacity: 0; transform: translate(-50%, -6px); } to { opacity: 1; transform: translate(-50%, 0); } }
@media (prefers-reduced-motion: reduce) {
  .du-spinner, .du-btn-fill[data-indeterminate='true'], .du-toast-progress > span[data-indeterminate='true'] { animation: none; }
  .du-btn-fill[data-indeterminate='true'], .du-toast-progress > span[data-indeterminate='true'] { width: 100%; opacity: 0.55; }
  .du-btn-fill, .du-toast-progress > span { transition: none; }
  .du-toast { animation: none; }
}
`

    function Svg({ children, size = 16, viewBox = '0 0 24 24', className }) {
      return h('svg', {
        className,
        width: size,
        height: size,
        viewBox,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.9,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
      }, children)
    }

    function CheckIcon({ size = 12, className }) {
      return h(Svg, { size, className }, h('path', { d: 'M20 6 9 17l-5-5' }))
    }

    function NoticeIcon({ tone }) {
      if (tone === 'success') {
        return h(Svg, { size: 18 }, h('circle', { cx: 12, cy: 12, r: 9 }), h('path', { d: 'm8.2 12.2 2.6 2.6 5-5.2' }))
      }
      if (tone === 'error') {
        return h(Svg, { size: 18 }, h('circle', { cx: 12, cy: 12, r: 9 }), h('path', { d: 'm9 9 6 6m0-6-6 6' }))
      }
      if (tone === 'warning') {
        return h(Svg, { size: 18 }, h('path', { d: 'M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z' }), h('path', { d: 'M12 9v4m0 3h.01' }))
      }
      if (tone === 'progress') {
        return h(Svg, { size: 18 }, h('path', { d: 'M20 11a8 8 0 1 0 .4 4' }), h('path', { d: 'M20 5v6h-6' }))
      }
      return h(Svg, { size: 18 }, h('path', { d: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9' }), h('path', { d: 'M10 21h4' }))
    }

    function noticeView(notice, t, controller) {
      switch (notice.kind) {
        case 'updates':
          return {
            tone: 'info', icon: 'info', duration: 15000,
            text: notice.failed > 0
              ? t('noticeUpdatesPartial', { count: notice.count, failed: notice.failed })
              : t('noticeUpdates', { count: notice.count }),
            action: { label: t('viewPlugins'), onClick: () => controller.openPlugins() },
          }
        case 'check-failed':
          return { tone: 'error', icon: 'error', duration: 18000, text: t('noticeCheckFailed', { reason: notice.reason || t('reasonUnknown') }) }
        case 'update-progress':
          return { tone: 'info', icon: 'progress', duration: Infinity, busy: true, indeterminate: true, text: t('workingSingle', { name: notice.name, from: notice.from, to: notice.to }) }
        case 'batch-progress':
          return { tone: 'info', icon: 'progress', duration: Infinity, busy: true, progress: notice.total > 0 ? notice.completed / notice.total : 0, text: t('workingBatch', { name: notice.name, current: notice.current, total: notice.total }) }
        case 'update-success':
          return { tone: 'success', icon: 'success', duration: 8000, text: t('singleSuccess', { name: notice.name, version: notice.to }) }
        case 'update-restart':
          return { tone: 'warning', icon: 'warning', duration: 14000, text: t('singleRestart', { name: notice.name, version: notice.to }) }
        case 'update-failed':
          return { tone: 'error', icon: 'error', duration: 20000, text: notice.pendingBuilds ? t('singlePendingBuilds', { name: notice.name }) : t('singleFailed', { name: notice.name, reason: notice.reason || t('reasonUnknown') }) }
        case 'batch-success':
          return { tone: 'success', icon: 'success', duration: 10000, text: t('batchSuccess', { count: notice.count }) }
        case 'batch-success-restart':
          return { tone: 'warning', icon: 'warning', duration: 15000, text: t('batchSuccessRestart', { count: notice.count, restart: notice.restart }) }
        case 'batch-partial':
          return { tone: 'warning', icon: 'warning', duration: 18000, text: t('batchPartial', { ok: notice.ok, failed: notice.failed, names: notice.names }) }
        case 'batch-failed':
          return { tone: 'error', icon: 'error', duration: 22000, text: notice.pendingBuilds ? t('batchAllFailedPending', { failed: notice.failed, name: notice.name }) : t('batchAllFailed', { failed: notice.failed, name: notice.name, reason: notice.reason || t('reasonUnknown') }) }
        case 'batch-empty':
          return { tone: 'info', icon: 'info', duration: 5000, text: t('batchEmpty') }
        default:
          return null
      }
    }

    function Toast({ notice, t, controller }) {
      const view = noticeView(notice, t, controller)
      React.useEffect(() => {
        if (!view || !Number.isFinite(view.duration)) return undefined
        const timer = setTimeout(() => controller.dismissNotice(notice.id), view.duration)
        return () => clearTimeout(timer)
      }, [notice.id, view?.duration])
      if (!view) return null
      const measured = typeof view.progress === 'number' && Number.isFinite(view.progress)
      const element = h('div', {
        className: 'du-toast du-root',
        role: view.tone === 'error' ? 'alert' : 'status',
        'aria-live': view.tone === 'error' ? 'assertive' : 'polite',
        'aria-atomic': true,
        'data-dsh-update-assistant-toast': notice.kind,
        'data-tone': view.tone,
      },
        h('span', { className: 'du-toast-icon', 'data-tone': view.icon === 'success' ? 'success' : view.icon === 'error' ? 'error' : view.icon === 'progress' ? 'info' : 'neutral', 'aria-hidden': true }, h(NoticeIcon, { tone: view.icon })),
        h('div', { className: 'du-toast-body' },
          h('div', { className: 'du-toast-line' },
            h('span', null, view.text),
            view.action && h('button', { type: 'button', className: 'du-toast-action', onClick: view.action.onClick }, view.action.label),
          ),
          view.busy && h('div', { className: 'du-toast-progress', role: 'progressbar', 'aria-label': view.text, 'aria-valuemin': measured ? 0 : undefined, 'aria-valuemax': measured ? 1 : undefined, 'aria-valuenow': measured ? view.progress : undefined },
            h('span', { 'data-indeterminate': view.indeterminate ? 'true' : undefined, style: measured ? { width: `${Math.max(0, Math.min(1, view.progress)) * 100}%` } : undefined }),
          ),
        ),
        h('button', { type: 'button', className: 'du-toast-close', 'aria-label': t('dismiss'), title: t('dismiss'), onClick: () => controller.dismissNotice(notice.id) },
          h(Svg, { size: 14 }, h('path', { d: 'm6 6 12 12M18 6 6 18' })),
        ),
      )
      return createPortal(element, document.body)
    }

    function ToolbarControls({ state, t, controller }) {
      const entries = Object.values(state.entries)
      const available = entries.filter(entry => entry.status === 'available').length
      const failed = entries.filter(entry => entry.status === 'check-failed').length
      const noCompatible = entries.filter(entry => entry.status === 'no-compatible').length
      const restartCount = Object.keys(state.restartPending || {}).length
      const batch = state.batch
      const active = state.activeUpdate
      const busy = batch !== null || active !== null
      const checkingNow = state.phase === 'checking' || state.phase === 'idle'
      const progress = state.progress

      let status
      let tone = 'neutral'
      if (checkingNow) {
        status = progress && progress.total > 0
          ? t('checkingProgress', { done: progress.done, total: progress.total })
          : t('checkingStart')
        tone = 'neutral'
      } else if (restartCount > 0 && available === 0) {
        status = t('statusRestart', { count: restartCount })
        tone = 'warning'
      } else if (state.phase === 'failed') {
        status = t('statusAllFailed'); tone = 'error'
      } else if (busy) {
        status = t('statusUpdating'); tone = 'info'
      } else if (available > 0) {
        status = restartCount > 0
          ? t('statusAvailableRestart', { available, restart: restartCount })
          : failed > 0
            ? t('statusAvailablePartial', { available, failed })
            : t('statusAvailable', { count: available })
        tone = 'info'
      } else if (failed > 0) {
        status = failed === entries.length ? t('statusAllFailed') : t('statusSomeFailed', { failed })
        tone = 'error'
      } else if (entries.length === 0) {
        status = t('statusNoCandidates')
      } else if (noCompatible > 0) {
        status = t('statusNoInstallable')
      } else {
        status = t('statusAllCurrent')
      }

      const canUpdate = available > 0 && !busy && !checkingNow && state.phase === 'ready'
      const showSpinner = checkingNow || busy
      let label
      let measuredProgress = null
      let indeterminate = false
      if (batch) {
        const current = Math.min(batch.completed + 1, batch.total)
        label = t('updatingProgress', { current, total: batch.total })
        measuredProgress = batch.total > 0 ? batch.completed / batch.total : 0
      } else if (active) {
        label = t('updatingShort')
        indeterminate = true
      } else if (checkingNow) {
        label = t('checkingShort')
        indeterminate = true
      } else if (canUpdate) {
        label = t('updateAllCount', { count: available })
      } else {
        label = t('updateAll')
      }
      const buttonTitle = canUpdate
        ? t('updateAllAria', { count: available })
        : checkingNow ? t('checkingTitle') : busy ? t('statusUpdating') : state.phase === 'failed' ? t('statusAllFailed') : t('noUpdatesTitle')
      const button = h('button', {
        type: 'button',
        className: `du-btn du-btn--all ${busy || canUpdate ? 'du-btn--primary' : 'du-btn--outline'}`,
        disabled: !canUpdate,
        'data-busy': busy ? 'true' : undefined,
        'data-dsh-update-assistant-action': 'update-all',
        title: buttonTitle,
        'aria-label': buttonTitle,
        'aria-busy': showSpinner ? 'true' : undefined,
        onClick: () => { void controller.updateAll() },
      },
        showSpinner && h('span', { className: 'du-spinner', 'aria-hidden': true }),
        h('span', { className: 'du-btn-label' }, label),
        busy && h('span', { className: 'du-btn-track', 'aria-hidden': true },
          h('span', { className: 'du-btn-fill', 'data-indeterminate': indeterminate ? 'true' : undefined, style: measuredProgress !== null ? { width: `${Math.round(measuredProgress * 100)}%` } : undefined }),
        ),
      )
      return h(React.Fragment, null,
        button,
        h('span', { className: 'du-status', role: 'status', 'aria-live': 'polite', 'data-tone': tone, 'data-dsh-update-assistant-status': '' }, status),
      )
    }

    function CardUpdateButton({ name, state, t, controller }) {
      const entry = state.entries[name]
      if (!entry) return null
      const globalBusy = state.batch !== null || state.activeUpdate !== null || state.phase === 'checking' || state.phase === 'idle'
      const status = entry.status
      let variant = 'outline'
      let disabled = true
      let busy = false
      let label = t('update')
      let title
      let icon = null
      let dataState
      if (status === 'available') {
        disabled = globalBusy
        if (!disabled) variant = 'primary'
        title = disabled ? t('statusUpdating') : t('updateTo', { version: entry.targetVersion })
      } else if (status === 'updating') {
        variant = 'primary'; busy = true; label = t('updatingShort'); title = t('workingSingle', { name, from: entry.installedVersion, to: entry.targetVersion })
      } else if (status === 'updated') {
        if (entry.restart) {
          label = t('restartShort'); dataState = 'restart'; title = t('singleRestart', { name, version: entry.updatedTo })
        } else {
          label = t('updated'); icon = h(CheckIcon, { className: 'du-btn-icon' }); dataState = 'updated'; title = t('singleSuccess', { name, version: entry.updatedTo })
        }
      } else if (status === 'restart-pending') {
        label = t('restartShort'); dataState = 'restart'; title = t('singleRestart', { name, version: entry.restartTo ?? entry.updatedTo })
      } else if (status === 'check-failed') {
        title = t('checkFailedTitle', { reason: entry.error || t('reasonUnknown') })
      } else if (status === 'checking') {
        title = t('checkingTitle')
      } else if (status === 'failed') {
        title = entry.pendingBuilds ? t('singlePendingBuilds', { name }) : t('singleFailed', { name, reason: entry.error || t('reasonUnknown') })
      } else {
        title = t('currentTitle')
      }
      return h('button', {
        type: 'button',
        className: `du-btn du-btn--card du-btn--${variant}`,
        disabled,
        'data-busy': busy ? 'true' : undefined,
        'data-state': dataState,
        'data-dsh-update-assistant-action': 'update-one',
        'data-package': name,
        title,
        'aria-label': status === 'available' && !disabled ? t('updatePluginAria', { name, version: entry.targetVersion }) : `${label} · ${title}`,
        'aria-busy': busy ? 'true' : undefined,
        onClick: () => { void controller.updateOne(name) },
      },
        busy && h('span', { className: 'du-spinner', 'aria-hidden': true }),
        icon,
        h('span', { className: 'du-btn-label' }, label),
      )
    }

    function entryMeta(entry, t) {
      switch (entry.status) {
        case 'available':
          return t('rowAvailable', { version: entry.targetVersion })
        case 'checking':
          return t('checkingShort')
        case 'check-failed':
          return t('rowCheckFailed', { reason: entry.error || t('reasonUnknown') })
        case 'updating':
          return t('updatingShort')
        case 'updated':
          return entry.restart
            ? t('rowRestartPending', { version: entry.updatedTo })
            : t('rowUpdated', { version: entry.updatedTo })
        case 'restart-pending':
          return t('rowRestartPending', { version: entry.restartTo ?? entry.updatedTo })
        case 'failed':
          return entry.pendingBuilds ? t('rowPendingBuilds') : t('rowFailed', { reason: entry.error || t('reasonUnknown') })
        case 'no-compatible':
          return t('rowNoCompatible')
        case 'up-to-date':
          return t('rowCurrent')
        default:
          return ''
      }
    }

    function UpdatesTab({ t, controller, store, openPackage }) {
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot)
      const entries = Object.values(state.entries)
      return h('div', { className: 'du-tab du-root' },
        h('style', { 'data-dsh-update-assistant-style': '' }, STYLE),
        h('div', { className: 'du-tab-head' },
          h('div', { className: 'du-tab-heading' },
            h('h2', { className: 'du-tab-title' }, t('tabTitle')),
            h('p', { className: 'du-tab-desc' }, t('tabSubtitle')),
          ),
          h('div', { className: 'du-tab-actions' },
            h(ToolbarControls, { state, t, controller }),
          ),
        ),
        state.phase === 'failed' && state.listError
          ? h('p', { className: 'du-tab-note', role: 'status' }, t('rowCheckFailed', { reason: state.listError }))
          : null,
        entries.length > 0
          ? h('ul', { className: 'du-tab-list' }, entries.map(entry =>
              h('li', { key: entry.name, className: 'du-tab-row', 'data-state': entry.status },
                h('div', { className: 'du-tab-main' },
                  typeof openPackage === 'function'
                    ? h('button', {
                        type: 'button',
                        className: 'du-link',
                        title: t('openPlugin', { name: entry.name }),
                        onClick: () => { openPackage(entry.name) },
                      }, entry.name)
                    : h('span', { className: 'du-tab-name' }, entry.name),
                  h('span', { className: 'du-tab-meta' }, entryMeta(entry, t)),
                ),
                h(CardUpdateButton, { name: entry.name, state, t, controller }),
              ),
            ))
          : null,
      )
    }

    function DetailUpdateAction({ subject, t, controller, store }) {
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot)
      if (!subject || subject.kind !== 'bundle' || !subject.pkg) return null
      const name = subject.pkg.name
      if (!Object.prototype.hasOwnProperty.call(state.entries, name)) return null
      return h(React.Fragment, null,
        h('style', { 'data-dsh-update-assistant-style': '' }, STYLE),
        h(CardUpdateButton, { name, state, t, controller }),
      )
    }

    function UpdateAssistantOverlay({ t, controller, store }) {
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot)
      return h(React.Fragment, null,
        h('style', { 'data-dsh-update-assistant-style': '' }, STYLE),
        state.notice ? h(Toast, { key: state.notice.id, notice: state.notice, t, controller }) : null,
      )
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote:pluginManager'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICT), `${PLUGIN_ID}: dictionaries`)
        const t = ctx.locale.bind(NS)
        const controller = createController(ctx)
        let stopChanges
        try {
          stopChanges = ctx.remote.$on('plugin-manager/changed', () => { controller.onManagerChanged() })
        } catch (error) {
          ctx.logger?.warn?.('dsh-plugin-update-assistant: could not subscribe to plugin-manager/changed', error)
        }
        ctx.effect(() => () => {
          if (typeof stopChanges === 'function') stopChanges()
          controller.dispose()
        }, `${PLUGIN_ID}: controller`)
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: PLUGIN_ID,
          order: 0,
          locale: NS,
        }, (props) => h(UpdateAssistantOverlay, { ...props, controller, store: controller.store })))
        ctx.slots.inject('plugins.detail.actions', () => ctx.slots.register({
          name: 'plugins.detail.actions',
          id: PLUGIN_ID,
          locale: NS,
        }, (props) => h(DetailUpdateAction, { ...props, controller, store: controller.store })))
        ctx.slots.inject('plugins.tab', () => ctx.slots.register({
          name: 'plugins.tab',
          id: PLUGIN_ID,
          order: 0,
          label: () => t('tabLabel'),
          locale: NS,
        }, (props) => h(UpdatesTab, { ...props, controller, store: controller.store })))
        void controller.start()
      },
    }
  },
})
