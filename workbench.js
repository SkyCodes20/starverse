// Shared page shell. Callers own persistence, grading and workspace history.
window.Workbench = (() => {
  const snippets = {
    Java: 'java',
    Python: 'python3',
    C: 'c',
    'C++': 'cpp',
    JavaScript: 'javascript',
    TypeScript: 'typescript',
    'C#': 'csharp',
    Go: 'golang',
    Rust: 'rust',
    Kotlin: 'kotlin',
    Other: '',
  }
  const cache = new Map()
  async function template(lang, id) {
    const file = snippets[lang]
    if (!file) return ''
    if (!cache.has(file))
      cache.set(
        file,
        fetch('starters/' + file + '.json')
          .then((r) => {
            if (!r.ok) throw Error()
            return r.json()
          })
          .catch((e) => {
            cache.delete(file)
            throw e
          }),
      )
    return (await cache.get(file))[id]
  }
  const read = (k) => {
    try {
      return localStorage.getItem('sv.' + k)
    } catch {
      return null
    }
  }
  const remember = (k, v) => {
    try {
      localStorage.setItem('sv.' + k, v)
    } catch {}
  }
  function sources(item, max = 200000) {
    const map = {}
    if (item.codes !== undefined) {
      if (
        !item.codes ||
        typeof item.codes !== 'object' ||
        Array.isArray(item.codes)
      )
        throw Error('Invalid solutions')
      for (const [lang, text] of Object.entries(item.codes)) {
        if (
          !Object.hasOwn(snippets, lang) ||
          typeof text !== 'string' ||
          text.length > max
        )
          throw Error('Invalid solution')
        map[lang] = text
      }
    }
    if (item.code !== undefined && typeof item.code === 'string')
      map[item.lang || 'Java'] = item.code
    return map
  }
  function editor(host, item, save, cap = 200000, id) {
    const codes = sources(item, cap)
    let lang = item.lang || (item.code ? 'Java' : read('language')) || 'Java'
    if (!Object.hasOwn(snippets, lang)) lang = 'Java'
    host.innerHTML =
      '<div class="source-actions"><select aria-label="Language">' +
      Object.keys(snippets)
        .map((k) => '<option>' + k + '</option>')
        .join('') +
      '</select><button title="Insert the problem signature">Starter</button><button title="Copy code">Copy</button></div><div class="source-view"></div><small role="status"></small>'
    const select = host.querySelector('select'),
      [starter, copy] = host.querySelectorAll('button'),
      mount = host.children[1]
    let engine,
      token = 0,
      alive = true
    const message = (text) => (host.lastChild.textContent = text)
    const snapshot = () => ({
      lang,
      code: codes[lang] || '',
      codes: { ...codes },
    })
    function change(text) {
      codes[lang] = text
      starter.disabled = !!text || !snippets[lang]
      save(snapshot())
    }
    function load() {
      const serial = ++token
      engine?.destroy()
      engine = null
      select.value = lang
      const fallback = document.createElement('textarea')
      fallback.maxLength = cap
      fallback.value = codes[lang] || ''
      fallback.setAttribute('aria-label', 'Solution')
      fallback.oninput = () => change(fallback.value)
      mount.replaceChildren(fallback)
      starter.disabled = !!fallback.value || !snippets[lang]
      starter.title = snippets[lang]
        ? 'Insert the ' + lang + ' signature into an empty draft'
        : 'Plain text mode'
      message('Local draft · Run your solution on LeetCode')
      import('./editor/index.js')
        .then((mod) => {
          if (!alive || serial !== token) return
          const focused = document.activeElement === fallback
          if (focused) {
            fallback.onblur = () => {
              if (alive && serial === token) load()
            }
            return
          }
          fallback.remove()
          engine = mod.create(
            mount,
            codes[lang] || '',
            lang,
            cap,
            change,
            message,
          )
          host.dispatchEvent(new Event('editor-ready', { bubbles: true }))
        })
        .catch(() => {
          if (alive && serial === token) {
            mount.replaceChildren(fallback)
            message(
              'Plain text mode · use a local HTTP server for highlighting',
            )
          }
        })
    }
    select.onchange = () => {
      lang = select.value
      remember('language', lang)
      load()
      save(snapshot())
    }
    let font = Math.max(11, Math.min(26, +read('editorZoom') || 14))
    function zoomFont() {
      host.style.setProperty('--code-size', font + 'px')
    }
    zoomFont()
    mount.onkeydown = (e) => {
      if (
        !(e.metaKey || e.ctrlKey) ||
        e.altKey ||
        !['+', '=', '-', '0'].includes(e.key) ||
        !e.target.closest('.cm-content,textarea')
      )
        return
      e.preventDefault()
      e.stopPropagation()
      font =
        e.key === '0'
          ? 14
          : Math.max(11, Math.min(26, font + (e.key === '-' ? -1 : 1)))
      remember('editorZoom', font)
      zoomFont()
      engine?.measure()
    }
    load()
    starter.onclick = async () => {
      const serial = token
      if (codes[lang]) return
      starter.disabled = true
      try {
        const stub = await template(lang, id)
        if (!alive || serial !== token || codes[lang]) return
        if (!stub) {
          message(
            'No verified starter for this language. Try another language or open LeetCode.',
          )
          return
        }
        if (engine) engine.fill(stub)
        else {
          mount.firstChild.value = stub
          change(stub)
        }
      } catch {
        if (alive && serial === token)
          message('Could not load the starter. Try again.')
      } finally {
        if (alive && serial === token)
          starter.disabled = !!codes[lang] || !snippets[lang]
      }
    }
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(codes[lang] || '')
        message('Copied')
      } catch {
        message('Select text and copy with your keyboard.')
      }
    }
    return {
      snapshot,
      destroy() {
        alive = false
        engine?.destroy()
      },
    }
  }
  function split(container, key) {
    const bar = document.createElement('div')
    bar.className = 'divide'
    bar.tabIndex = 0
    bar.setAttribute('role', 'separator')
    bar.setAttribute('aria-label', 'Adjust panel width')
    bar.setAttribute('aria-orientation', 'vertical')
    bar.setAttribute('aria-valuemin', '28')
    bar.setAttribute('aria-valuemax', '72')
    container.children[0].after(bar)
    let percent
    function apply(n) {
      percent = Math.min(72, Math.max(28, Math.round(n)))
      container.style.setProperty('--left', percent + '%')
      bar.setAttribute('aria-valuenow', percent)
    }
    const save = () => remember(key, percent)
    apply(+read(key) || (key === 'markdown' ? 50 : 44))
    bar.onpointerdown = (e) => bar.setPointerCapture(e.pointerId)
    bar.onpointermove = (e) => {
      if (bar.hasPointerCapture(e.pointerId)) {
        const box = container.getBoundingClientRect()
        apply(((e.clientX - box.left) * 100) / box.width)
      }
    }
    bar.onlostpointercapture = save
    bar.onkeydown = (e) => {
      if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
        apply(percent + (e.key === 'ArrowLeft' ? -2 : 2))
        save()
      }
    }
    bar.ondblclick = () => {
      apply(50)
      save()
    }
  }
  function shell(root, left, panels, actions) {
    const layout = document.createElement('div')
    layout.className = 'lab'
    layout.innerHTML =
      '<div class="lab-tools" data-no-swipe><div class="focus-strip"><button class="run"></button><button class="gear" aria-label="Timer settings" title="Timer settings"><svg viewBox="0 0 24 24" fill="none" width="17" height="17" stroke="currentColor" stroke-width="1.6"><path d="M3 7h6m4 0h8M3 17h10m4 0h4"/><circle cx="11" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/></svg></button><button class="restart" aria-label="Reset timer" title="Reset timer">↺</button><button class="listen"></button><a class="grow" href="#garden"><span></span><span>Focus Companions<small></small></span></a></div></div><div class="phone-tabs"><button>Problem</button><button>Workspace</button></div><div class="columns" data-no-swipe><section class="read-pane"><div class="read-top">Problem <button aria-label="Maximize problem">⤢</button></div></section><section class="write-pane"><div class="lab-tabs"><button class="maximize" aria-label="Maximize workspace">⤢</button></div></section></div>'
    const $ = (s) => layout.querySelector(s)
    const right = $('.write-pane'),
      reader = $('.read-pane')
    reader.append(...left)
    root.append(layout)
    split($('.columns'), 'split')
    const toolbar = $('.lab-tools'),
      header = root.querySelector('.desk-bar,.rev-head')
    if (actions) toolbar.append(actions)
    const status = root.querySelector('#desk-status,.rev-end small')
    status.classList.add('lab-status')
    layout.append(status)
    if (root.id === 'desk') {
      header.querySelector('#desk-theme').before(toolbar)
      header.querySelector('#desk-bookmark').title = 'Bookmark'
      header
        .querySelector('#desk-bookmark')
        .setAttribute('aria-label', 'Bookmark')
    } else header.querySelector('#revision-skip').before(toolbar)
    const focus = toolbar.querySelector('.focus-strip')
    const opts = document.createElement('button')
    opts.className = 'timer-options'
    opts.innerHTML = '<span aria-hidden="true">⌄</span>'
    opts.title = 'Timer options'
    opts.setAttribute('aria-label', opts.title)
    opts.setAttribute('aria-expanded', 'false')
    const pop = document.createElement('div')
    pop.hidden = true
    pop.className = 'timer-pop'
    for (const [cls, name, handler] of [
      ['gear', 'Timer settings', () => studyClock.configure()],
      ['restart', 'Reset timer', () => studyClock.reset()],
    ]) {
      const b = focus.querySelector('.' + cls)
      b.textContent = name
      pop.append(b)
      b.onclick = () => {
        togglePop(false)
        handler()
      }
    }
    function togglePop(v) {
      pop.hidden = !v
      opts.setAttribute('aria-expanded', v)
      if (!v) opts.focus({ preventScroll: true })
    }
    focus.querySelector('.run').after(opts, pop)
    opts.onclick = () => togglePop(pop.hidden)
    const dismiss = (e) => {
      if (!pop.hidden && !pop.contains(e.target) && !opts.contains(e.target)) {
        pop.hidden = true
        opts.setAttribute('aria-expanded', 'false')
      }
    }
    document.addEventListener('pointerdown', dismiss, true)
    focus.onkeydown = (e) => {
      if (e.key === 'Escape' && !pop.hidden) {
        e.preventDefault()
        e.stopPropagation()
        togglePop(false)
      }
    }
    const tool = (s) => toolbar.querySelector(s)

    function activate(name) {
      for (const [key, panel] of Object.entries(panels)) {
        panel.hidden = name !== key
        panel.classList.add('lab-panel')
      }
      layout
        .querySelectorAll('[data-view]')
        .forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === name))
    }
    for (const [name, panel] of Object.entries(panels)) {
      const b = document.createElement('button')
      b.textContent = name
      b.dataset.view = name
      b.onclick = () => activate(name)
      $('.maximize').before(b)
      right.append(panel)
    }
    function side(active) {
      layout.dataset.mobile = active
      layout
        .querySelectorAll('.phone-tabs button')
        .forEach((b, i) => b.setAttribute('aria-pressed', i === active))
    }
    layout
      .querySelectorAll('.phone-tabs button')
      .forEach((b, i) => (b.onclick = () => side(i)))
    function zoom(which) {
      layout.dataset.zoom = layout.dataset.zoom === which ? '' : which
      for (const [b, role, label] of [
        [$('.maximize'), 'right', 'workspace'],
        [$('.read-top button'), 'left', 'problem'],
      ]) {
        const wide = layout.dataset.zoom === role
        b.innerHTML = icon(wide ? 'collapse' : 'expand')
        b.title = wide ? 'Restore split' : 'Maximize ' + label
        b.setAttribute('aria-label', b.title)
      }
    }
    $('.maximize').onclick = () => zoom('right')
    $('.read-top button').onclick = () => zoom('left')
    layout.onkeydown = (e) => {
      if (e.key === 'Escape' && layout.dataset.zoom && !e.defaultPrevented) {
        e.preventDefault()
        zoom('')
      }
    }
    tool('.run').onclick = () => studyClock.toggle()
    tool('.listen').onclick = () => focusAudio.open()
    tool('.grow').onclick = () => {
      window.gardenOrigin =
        root.id === 'desk'
          ? '#dsa/solve/' +
            document.getElementById('desk-id').textContent.slice(3)
          : '#revision/attempt'
    }
    function refresh() {
      if (
        !layout.isConnected ||
        root.hidden ||
        (root.id === 'desk' && !root.open) ||
        document.hidden
      )
        return
      const t = studyClock.snapshot(),
        a = focusAudio.snapshot()
      if (t) {
        const label =
          (t.running ? 'Ⅱ ' : '▶ ') +
          t.text +
          (t.phase === 'focus' ? '' : ' · ' + t.name)
        const owner =
          t.owner !==
          Number(
            root.id === 'desk'
              ? document.getElementById('desk-id').textContent.slice(3)
              : 0,
          )
            ? t.owner
              ? 'LC ' + t.owner
              : 'Study Center'
            : ''
        const run = tool('.run')
        if (run.dataset.label !== label) {
          run.dataset.label = label
          run.textContent = label
        }
        run.dataset.owner = owner
        run.title = owner ? 'Time is recorded under ' + owner : 'Focus timer'
        tool('.run').setAttribute(
          'aria-label',
          (t.running ? 'Pause' : 'Start') + ' ' + t.name + ' ' + t.text,
        )
      }
      const track = a.state === 'playing' ? a.title : 'Focus audio'
      if (tool('.listen').title !== track) {
        tool('.listen').title = track
        tool('.listen').setAttribute('aria-label', 'Audio settings · ' + track)
        tool('.listen').innerHTML = icon('headphones') + '<span></span>'
        tool('.listen span').textContent = track
      }
      const m = memories.snapshot()
      drawSprout(tool('.grow span'), m)
      const p = m.plant
      tool('.grow').title = p
        ? Buddies.label(p) + ' · Focus Companions'
        : 'Choose a focus companion'
      const growth = p
        ? Math.floor((p.ms * 100) / (Math.round(p.hours * 60) * 60000)) + '%'
        : '+'
      if (tool('.grow small').textContent !== growth)
        tool('.grow small').textContent = growth
    }
    const events = ['timer-update', 'audio-update', 'memory-change', 'pageshow']
    events.forEach((e) => window.addEventListener(e, refresh))
    let storageKey, restoreView, frame
    function rememberView() {
      if (!storageKey || !layout.isConnected) return
      const cm = $('.cm-scroller')
      const values = {
        tab: $('.lab-tabs [aria-pressed=true]')?.dataset.view,
        side: +layout.dataset.mobile,
        zoom: layout.dataset.zoom,
        read: reader.scrollTop,
        write: right.scrollTop,
        code: cm?.scrollTop || 0,
        x: cm?.scrollLeft || 0,
        notes: $('.lab-panel:not([hidden])')?.scrollTop || 0,
      }
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(values))
      } catch {}
    }
    function restoreScroll() {
      if (!restoreView) return
      const v = restoreView
      reader.scrollTop = v.read || 0
      right.scrollTop = v.write || 0
      const pane = $('.lab-panel:not([hidden])')
      if (pane) pane.scrollTop = v.notes || 0
      const cm = $('.cm-scroller')
      if (cm) {
        cm.scrollTop = v.code || 0
        cm.scrollLeft = v.x || 0
      }
    }
    function resume() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        restoreScroll()
        frame = requestAnimationFrame(restoreScroll)
      })
    }
    layout.addEventListener('editor-ready', resume)
    for (const type of ['pointerdown', 'wheel', 'keydown', 'touchstart'])
      layout.addEventListener(type, () => (restoreView = null), {
        capture: true,
        passive: true,
      })
    window.addEventListener('pagehide', rememberView)
    function reset(key, changed = false) {
      pop.hidden = true
      opts.setAttribute('aria-expanded', 'false')
      storageKey = key ? 'sv.view.' + key : null
      restoreView = null
      if (storageKey && !changed)
        try {
          restoreView = JSON.parse(sessionStorage.getItem(storageKey))
        } catch {}
      const v = restoreView || {}
      activate(Object.hasOwn(panels, v.tab) ? v.tab : 'Code')
      side(v.side === 1 ? 1 : 0)
      layout.dataset.zoom = ''
      zoom(v.zoom || '')
      reader.scrollTop = 0
      right.scrollTop = 0
      refresh()
    }
    reset()
    return {
      reset,
      resume,
      remember: rememberView,
      destroy() {
        cancelAnimationFrame(frame)
        window.removeEventListener('pagehide', rememberView)
        document.removeEventListener('pointerdown', dismiss, true)
        events.forEach((e) => window.removeEventListener(e, refresh))
        layout.remove()
      },
    }
  }
  return {
    shell,
    editor,
    split,
    sources,
    supports: (lang) =>
      typeof lang === 'string' && Object.hasOwn(snippets, lang),
  }
})()
