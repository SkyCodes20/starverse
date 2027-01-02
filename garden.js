;(() => {
  const mem = window.memories,
    hour = 3600000
  const $ = (id) => document.getElementById(id)
  const date = (t) =>
    new Date(t).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  const duration = (ms) =>
    [
      Math.floor(ms / hour),
      Math.floor(ms / 60000) % 60,
      Math.floor(ms / 1000) % 60,
    ]
      .map((n) => String(n).padStart(2, '0'))
      .join(':')
  let audio = null,
    previous = '',
    drawKey = ''
  const options = (values, unit = '') =>
    values
      .map((v) => '<option value="' + v + '">' + v + unit + '</option>')
      .join('')
  const target = (p) => Math.round(p.hours * 60) * 60000
  const goalText = (p) => {
    const m = Math.round(p.hours * 60)
    return [
      Math.floor(m / 60) ? Math.floor(m / 60) + 'h' : '',
      m % 60 ? (m % 60) + 'm' : '',
    ]
      .filter(Boolean)
      .join(' ')
  }
  const tree = (p) => Buddies.art(p, true)
  function exportTree(p) {
    const svg = tree(p)
    const img = new Image(),
      url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = 1440
      c.height = 1000
      const ctx = c.getContext('2d')
      ctx.fillStyle = '#101d1c'
      ctx.fillRect(0, 0, 1440, 1000)
      ctx.drawImage(img, 0, 0, 1440, 940)
      ctx.fillStyle = '#d9e7d1'
      ctx.font = '24px sans-serif'
      ctx.fillText(
        'STARVERSE · ' +
          p.species +
          ' · ' +
          duration(p.ms) +
          ' / ' +
          goalText(p),
        30,
        975,
      )
      const a = document.createElement('a')
      a.download = 'STARVERSE-' + p.species + '.png'
      a.href = c.toDataURL()
      a.click()
      URL.revokeObjectURL(url)
    }
    img.onerror = () => URL.revokeObjectURL(url)
    img.src = url
  }
  function garden(s) {
    const p = s.plant,
      box = $('garden'),
      gallery = location.hash === '#garden/gallery',
      last = s.trees[0]
    box.dataset.plant = p?.id || ''
    const nav =
      '<header class="garden-nav"><a href="#home">‹ Home</a><span>Focus Companions</span><a href="#study">Study Center ›</a></header>'
    if (gallery) {
      box.innerHTML =
        nav +
        '<div class="garden-gallery"><a class="soft-link" href="#garden">‹ Back to companions</a><h2>My collection</h2><div id="grove"></div></div>'
      for (const t of s.trees) {
        const card = document.createElement('article')
        card.innerHTML =
          tree(t) +
          '<strong></strong><small>' +
          date(t.done) +
          '</small><button class="outline">Save PNG</button>'
        card.querySelector('strong').textContent =
          Buddies.label(t) + ' · ' + goalText(t)
        card.querySelector('button').onclick = () => exportTree(t)
        $('grove').append(card)
      }
      if (!last)
        $('grove').textContent = 'Your fully grown companions will appear here.'
      return
    }
    drawKey = ''
    box.innerHTML =
      nav +
      `<div class="haven">
      <div id="scene-art"></div>
      <div class="haven-head"><div><strong id="buddy-name"></strong><small id="plant-status"></small></div><button class="outline" id="garden-settings">Settings</button></div>
      <div class="haven-controls">
      <div id="growth-line"><span id="plant-time"></span><span id="grow-left"></span></div>
      <progress id="plant-progress" aria-label="Growth" max="1"></progress>
      <button type="button" id="garden-config" title="Timer settings" aria-label="Timer settings" aria-haspopup="dialog"><span id="phase-label">Focus session</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></svg></button>
      <div class="clock-row"><button id="garden-clock" class="solid">Choose</button><button type="button" id="garden-edit-time" title="Change focus duration" aria-haspopup="dialog"><strong id="garden-time" role="timer">—</strong></button><button id="garden-reset" class="outline">Reset timer</button></div>
      <div class="garden-audio"><button id="garden-listen" class="outline">Play audio</button><button id="garden-sound" class="outline">Sound</button><input id="garden-level" type="range" min="0" max="100" aria-label="Volume"></div>
      <div class="garden-links"><button id="garden-new">Start new</button><a href="#garden/gallery">My collection · ${s.trees.length}</a><button id="garden-save">Save PNG</button></div>
      <small class="memory-warning" role="status"></small></div></div>
      <dialog id="plant-settings" class="sv-dialog" aria-labelledby="plant-heading"><form id="plant-form">
      <header><h3 id="plant-heading">Focus Companions</h3><button type="button" id="garden-cancel" aria-label="Close">×</button></header>
      <small>Friendly virtual study partners.</small>
      <fieldset><legend>Companion</legend><div class="pet-choices">${Object.entries(
        Buddies.all,
      )
        .filter(([k]) => !['Willow', 'Ember'].includes(k) || k === p?.species)
        .map(
          ([k, [name, type]]) =>
            `<label title="${type}"><input type="radio" name="species" value="${k}">${Buddies.art({ species: k, hours: 1, ms: 2800000 })}<span>${name}${k === 'Ember' ? ' tree' : ''}</span></label>`,
        )
        .join('')}</div></fieldset>
      <input class="field" name="nickname" aria-label="Nickname" maxlength="24" placeholder="Nickname (optional)">
      <fieldset><legend>Time to evolve</legend><div class="choice-row">${[30, 45, 60, 120, 240, 480, 960, 'custom'].map((m) => `<label><input type="radio" name="goal" value="${m}"><span>${m === 'custom' ? 'Custom' : m < 60 ? m + 'm' : m / 60 + 'h'}</span></label>`).join('')}</div></fieldset>
      <label id="custom-min" hidden>Minutes (30–960)<input name="minutes" class="field" type="number" min="30" max="960" step="1" required></label>
      <fieldset><legend>Focus mode</legend><div class="choice-row modes"><label><input name="mode" type="radio" value="standard"><span>Standard</span></label><label><input name="mode" type="radio" value="strict"><span>Strict</span></label></div></fieldset>
      <small id="mode-info"></small><small id="garden-error" role="status"></small><button class="solid">Save settings</button></form></dialog>`
    if (window.gardenOrigin) {
      const back = document.createElement('a')
      back.href = window.gardenOrigin
      back.textContent = '‹ Return to workspace'
      back.className = 'return-work'
      box.querySelector('.garden-links').prepend(back)
    }
    const form = $('plant-form'),
      f = form.elements,
      modal = $('plant-settings')
    let fresh = false
    function fields() {
      const custom = f.goal.value === 'custom'
      $('custom-min').hidden = f.minutes.disabled = !custom
      $('mode-info').textContent =
        f.mode.value === 'strict'
          ? 'Growth reverses while this tab is hidden during focus. Pauses and breaks freeze progress.'
          : 'Focus counts even when you leave the tab. Pauses and breaks freeze progress.'
    }
    function settings(reset) {
      fresh = reset
      const m = reset ? 30 : p ? Math.round(p.hours * 60) : 30
      f.goal.value = [30, 45, 60, 120, 240, 480, 960].includes(m)
        ? String(m)
        : 'custom'
      f.minutes.value = m
      f.species.value = p?.species || 'Draco'
      f.nickname.value = reset ? '' : p?.nickname || ''
      f.mode.value = p?.strict ? 'strict' : 'standard'
      $('garden-error').textContent = ''
      form.querySelector('.solid').textContent =
        reset || !p ? 'Choose companion' : 'Save settings'
      fields()
      modal.showModal()
    }
    form.onchange = fields
    $('garden-settings').onclick = () => settings(false)
    $('garden-new').hidden = !p
    $('garden-new').onclick = () => settings(true)
    $('garden-save').hidden = !p && !last
    $('garden-save').onclick = () => {
      const t = mem.snapshot()
      if (t.plant || t.trees[0]) exportTree(t.plant || t.trees[0])
    }
    $('garden-cancel').onclick = () => modal.close()
    form.onsubmit = async (e) => {
      e.preventDefault()
      const mins = +(f.goal.value === 'custom' ? f.minutes.value : f.goal.value)
      if (!Number.isInteger(mins) || mins < 30 || mins > 960) return
      if (
        fresh &&
        !(await ask(
          'Start a new companion?',
          'Active growth will start at zero. Your timer, history and collection stay unchanged.',
          'Start new',
        ))
      )
        return
      if (
        !fresh &&
        p &&
        mem.snapshot().plant?.ms >= mins * 60000 &&
        !(await ask(
          'Complete this companion?',
          'Your saved growth already meets this shorter goal.',
          'Add to collection',
        ))
      )
        return
      if (!form.isConnected) return
      const ok = mem.plantTree(
        p?.id || null,
        {
          species: f.species.value,
          strict: f.mode.value === 'strict',
          hours: mins / 60,
          nickname: f.nickname.value.trim(),
        },
        fresh,
        window.studyClock?.snapshot(),
      )
      if (!ok) {
        $('garden-error').textContent = mem.warning()
        return
      }
      modal.close()
      garden(mem.snapshot())
      update()
    }
    $('garden-clock').onclick = () => {
      if (!p && !window.studyClock?.snapshot()?.started) settings(false)
      else window.studyClock?.toggle()
    }
    $('garden-reset').onclick = async () => {
      if (
        await ask(
          'Reset this session?',
          'Earned growth and logged study time will stay.',
          'Reset timer',
        )
      )
        studyClock.reset()
    }
    $('garden-config').onclick = $('garden-edit-time').onclick = () => window.studyClock?.configure()
    $('garden-listen').onclick = () => window.focusAudio?.toggle()
    $('garden-sound').onclick = () => window.focusAudio?.open()
    $('garden-level').oninput = (e) =>
      window.focusAudio?.volume(+e.target.value)
  }
  function warn() {
    document
      .querySelectorAll('.memory-warning')
      .forEach((x) => (x.textContent = mem.warning()))
  }
  function hush() {
    if (audio) {
      audio.pause()
      audio = null
    }
  }
  function capsules(s) {
    const box = $('capsules')
    box.innerHTML =
      `<div class="letter-banner"><div>To my future self...</div></div>
      <form id="seal-form"><label>Title<input name="title" maxlength="90" required placeholder="A moment worth keeping"></label><label>Your letter<textarea name="letter" required maxlength="10000" rows="6"></textarea></label>
      <fieldset><legend>Open in</legend><div class="choice-row">${[7, 14, 30, 'custom'].map((d) => '<label><input name="delay" type="radio" value="' + d + '" ' + (d === 7 ? 'checked' : '') + '><span>' + (d === 'custom' ? 'Custom' : d + ' days') + '</span></label>').join('')}</div></fieldset>
      <label id="custom-day" hidden>Days (7–30)<input class="field" name="days" type="number" disabled min="7" max="30" step="1" required></label>
      <div class="memory-actions"><label class="check"><input id="letter-sound" type="checkbox"> Opening music</label><button class="solid">Seal letter</button></div></form>` +
      '<p>Stored in this browser. The seal uses your device clock. Letters are readable in storage and exported JSON. Back up before switching devices.</p><small class="memory-warning" role="status"></small>' +
      '<div class="memory-actions"><a href="#dsa/backups">Progress & backups ↗</a></div><div id="letters"></div>' +
      '<dialog id="letter-view" aria-labelledby="letter-title"><button aria-label="Close letter" class="outline">×</button><small></small><h3 id="letter-title"></h3><p></p></dialog>'
    const seal = $('seal-form')
    const days=seal.elements.days
    const validateDays=()=>{
      days.setCustomValidity('')
      if(!days.disabled&&!days.validity.valid)days.setCustomValidity('Enter a whole number from 7 to 30 days.')
    }
    days.oninput=days.oninvalid=validateDays
    seal.onchange = () => {
      $('custom-day').hidden = seal.elements.days.disabled =
        seal.elements.delay.value !== 'custom'
      validateDays()
    }
    seal.onreset = () => setTimeout(() => seal.onchange())
    $('seal-form').onsubmit = (e) => {
      e.preventDefault()
      const f = e.target.elements,
        at = Date.now(),
        title = f.title.value.trim(),
        text = f.letter.value.trim()
      if (!title || !text) {
        box.querySelector('.memory-warning').textContent =
          'Enter a title and letter.'
        return
      }
      const days = +(f.delay.value === 'custom' ? f.days.value : f.delay.value)
      if (!Number.isInteger(days) || days < 7 || days > 30) return
      const c = {
        id: mem.id(),
        title,
        text,
        at,
        due: at + days * 24 * hour,
        opened: 0,
      }
      if (mem.change((state) => state.capsules.unshift(c))) {
        e.target.reset()
        list(mem.snapshot())
        box.querySelector('.memory-warning').textContent =
          'Sealed until ' + date(c.due)
      } else warn()
    }
    const modal = $('letter-view')
    modal.querySelector('button').onclick = () => modal.close()
    modal.onclose = hush
    $('letters').onclick = (e) => {
      const id = e.target.closest('button')?.dataset.id
      const c = mem.snapshot().capsules.find((v) => v.id === id)
      if (!c || (Date.now() < c.due && !c.opened)) return
      if (
        !c.opened &&
        !mem.change((state) => {
          state.capsules.find((x) => x.id === id).opened = Date.now()
        })
      ) {
        warn()
        return
      }
      modal.querySelector('small').textContent = 'Written ' + date(c.at)
      $('letter-title').textContent = c.title
      modal.querySelector('p').textContent = c.text
      modal.showModal()
      if ($('letter-sound').checked) {
        audio = new Audio('assets/focus/letter.mp3')
        audio.loop = false
        audio.volume = 0.25
        audio.play().catch(hush)
      }
      list(mem.snapshot())
    }
    list(s)
  }
  function list(s) {
    $('letters').replaceChildren()
    for (const c of s.capsules) {
      const row = document.createElement('article')
      row.innerHTML =
        '<div><strong></strong><small></small></div><button class="outline"></button>'
      row.querySelector('strong').textContent = c.title
      row.querySelector('small').textContent = c.opened
        ? 'Opened ' + date(c.opened)
        : 'Unlocks ' + date(c.due)
      const b = row.querySelector('button')
      b.dataset.id = c.id
      b.disabled = !c.opened && Date.now() < c.due
      if (b.disabled) b.dataset.due = c.due
      b.textContent = c.opened
        ? 'Read again'
        : b.disabled
          ? 'Sealed'
          : 'Open letter'
      $('letters').append(row)
    }
  }
  function controls() {
    if (document.body.dataset.page !== 'garden' || !$('garden-level')) return
    const a = window.focusAudio?.snapshot(),
      t = window.studyClock?.snapshot()
    if (!a || !t) return
    const soundButton=$('garden-sound')
    if(soundButton.dataset.name!==a.title){
      soundButton.dataset.name=a.title
      soundButton.innerHTML=icon('down')
      soundButton.prepend(document.createTextNode(a.title+' '))
    }
    $('garden-listen').textContent =
      {
        playing: 'Pause audio',
        loading: 'Cancel',
        paused: 'Resume audio',
        error: 'Retry audio',
      }[a.state] || 'Play audio'
    $('garden-level').value = a.level
    const p = mem.snapshot().plant
    $('garden-clock').textContent =
      !p && !t.started
        ? 'Choose'
        : t.running
          ? 'Pause'
          : t.started
            ? 'Resume'
            : t.phase === 'focus'
              ? 'Start focus'
              : 'Start break'
    $('garden-time').textContent = t.text
    $('phase-label').textContent =
      (t.phase === 'focus' ? 'Focus session' : t.name) +
      (t.owner ? ' · LC ' + t.owner : '')
  }
  for (const event of ['timer-update', 'audio-level', 'audio-update'])
    window.addEventListener(event, controls)
  function update() {
    const page = document.body.dataset.page
    if (!['study', 'garden', 'capsules'].includes(page)) return
    const state = mem.snapshot(),
      p = state.plant
    if (page === 'capsules') {
      for (const button of document.querySelectorAll('#letters [data-due]')) {
        const left = Number(button.dataset.due) - Date.now()
        if (left <= 0) {
          list(state)
          break
        }
        button.textContent = 'Sealed · ' + duration(left + 999)
      }
      return
    }
    if (page === 'study' && $('garden-link')) {
      const link = $('garden-link')
      link.querySelector('small').textContent = p
        ? Buddies.label(p) + ' · ' + duration(p.ms) + ' / ' + goalText(p)
        : 'Choose a companion'
      link.querySelector('progress').value = p ? p.ms / target(p) : 0
      window.drawSprout(link.firstChild, state)
    }
    controls()
    if (page !== 'garden' || location.hash === '#garden/gallery') return
    if ($('garden').dataset.plant !== (p?.id || '')) garden(state)
    if (!$('plant-time')) return
    const t = window.studyClock?.snapshot(),
      shown = p || state.trees[0],
      ready = !!shown && !p
    const sleep = !!p && (!t?.running || t.phase !== 'focus')
    $('buddy-name').textContent = shown
      ? Buddies.label(shown)
      : 'Focus Companions'
    $('plant-status').textContent = p
      ? (p.run
          ? p.run.away && p.strict
            ? 'Restoring balance'
            : 'Growing'
          : 'Resting') +
        ' · ' +
        (p.strict ? 'Strict' : 'Standard') +
        ' · ' +
        Buddies.percent(p) +
        '%'
      : ready
        ? 'Fully grown · in your collection'
        : 'Friendly virtual study partners.'
    const earned = shown ? Math.floor(shown.ms / 1000) : 0
    $('plant-time').textContent = shown
      ? duration(earned * 1000) + ' / ' + goalText(shown)
      : 'Choose your study partner'
    $('grow-left').textContent = p
      ? duration(target(p) - earned * 1000) + ' to evolve'
      : ''
    $('plant-progress').value = shown ? shown.ms / target(shown) : 0
    const next = [
      shown?.id,
      shown?.species,
      shown ? Math.floor(Buddies.percent(shown) / 25) : 0,
      sleep,
    ].join('.')
    if (next !== drawKey) {
      const stage = $('scene-art')
      stage.innerHTML = Buddies.art(shown, true, sleep)
      stage.classList.toggle('sleeping', sleep)
      if (drawKey && !sleep && motionEnabled())
        stage.querySelector('svg').classList.add('awaken')
      drawKey = next
    }
  }
  function render() {
    const page = document.body.dataset.page
    if (page !== 'garden') window.gardenOrigin = null
    if (page !== 'capsules') {
      hush()
      if ($('letter-view')?.open) $('letter-view').close()
    }
    if (
      page === 'garden' &&
      (previous !== location.hash || !$('garden').children.length)
    )
      garden(mem.snapshot())
    if (page === 'capsules' && !$('seal-form')) capsules(mem.snapshot())
    else if (page === 'capsules' && page !== previous) list(mem.snapshot())
    previous = page === 'garden' ? location.hash : page
    update()
    warn()
  }
  window.addEventListener('backup-imported',()=>{if($('letters'))list(mem.snapshot())})
  window.renderMemories = render
  window.addEventListener('hashchange', render)
  window.addEventListener('storage', (e) => {
    if (e.key === 'starverse.memories.v1') {
      if ($('letters')) list(mem.snapshot())
      update()
    }
  })
  let resizeFrame
  window.addEventListener('resize', () => {
    if (document.body.dataset.page === 'garden') {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => {
        drawKey = ''
        update()
      })
    }
  })
  window.addEventListener('timer-update', () => {
    if (document.body.dataset.page === 'garden') update()
  })
  setInterval(() => {
    if (
      !document.hidden &&
      !(
        document.body.dataset.page === 'garden' &&
        window.studyClock?.snapshot()?.running
      )
    )
      update()
  }, 1000)
})()
