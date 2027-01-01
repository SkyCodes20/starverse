window.ask = function (title, body, action, index, total, single = false) {
  return new Promise((resolve) => {
    const box = document.createElement('dialog')
    box.className = 'sv-dialog ask'
    box.setAttribute('aria-label', title)
    box.innerHTML =
      '<h3></h3><p></p><div class="ask-meter"></div><form method="dialog"><button class="outline" value="cancel" autofocus>Cancel</button><button class="solid" value="ok"></button></form>'
    box.querySelector('h3').textContent = title
    box.querySelector('p').textContent = body
    if (total)
      box.querySelector('.ask-meter').innerHTML =
        'Question ' +
        index +
        ' / ' +
        total +
        '<progress max="' +
        total +
        '" value="' +
        index +
        '"></progress>'
    if (single) box.querySelector('.outline').remove()
    box.querySelector('.solid').textContent = action
    const dismiss = () => box.close('cancel')
    window.addEventListener('hashchange', dismiss)
    box.onclose = () => {
      window.removeEventListener('hashchange', dismiss)
      resolve(box.returnValue === 'ok')
      box.remove()
    }
    document.body.append(box)
    box.showModal()
  })
}
;(() => {
  const button = document.getElementById('world-open'),
    key = 'sv.worlds.discovered'
  let hint, timer
  function dismiss() {
    clearTimeout(timer)
    hint?.remove()
    button.classList.remove('hinted')
    try {
      localStorage.setItem(key, '1')
    } catch {}
  }
  button.addEventListener('click', dismiss)
  try {
    if (localStorage.getItem(key)) return
  } catch {}
  function suggest() {
    try {
      if (localStorage.getItem(key)) return
    } catch {}
    clearTimeout(timer)
    timer = setTimeout(() => {
      if (
        document.hidden ||
        document.body.dataset.page !== 'home' ||
        document.querySelector('dialog[open],.looking,.nav-menu:not([hidden])')
      )
        return
      hint = document.createElement('aside')
      hint.className = 'world-hint'
      hint.innerHTML =
        '<button>Explore 10 worlds</button><button aria-label="Dismiss tip">×</button>'
      hint.firstChild.onclick = () => button.click()
      hint.lastChild.onclick = dismiss
      button.after(hint)
      button.classList.add('hinted')
      timer = setTimeout(dismiss, 11000)
    }, 3300)
  }
  window.addEventListener('hashchange', () => {
    if (hint?.isConnected) dismiss()
    else suggest()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hint?.isConnected) dismiss()
  })
  suggest()
})()
