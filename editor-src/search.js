import {
  search,
  SearchQuery,
  getSearchQuery,
  setSearchQuery,
  findNext,
  findPrevious,
  replaceNext,
  replaceAll,
  closeSearchPanel,
} from '@codemirror/search'
import { Prec } from '@codemirror/state'

function panel(view) {
  const dom = document.createElement('section')
  dom.className = 'mini-find'
  dom.setAttribute('aria-label', 'Find and replace')
  dom.innerHTML = `<div><button title="Toggle replace" aria-expanded="false">›</button><input main-field aria-label="Find" placeholder="Find" spellcheck="false"><button aria-pressed="false" title="Match case">Aa</button><button aria-pressed="false" title="Whole word">ab</button><button aria-pressed="false" title="Regular expression">.*</button><small aria-live="polite"></small><button title="Previous match">↑</button><button title="Next match">↓</button><button title="Close">×</button></div><div hidden><input aria-label="Replace" placeholder="Replace" spellcheck="false"><button>Replace</button><button>All</button></div>`
  const [open, cs, word, regex, prev, next, close, replace, all] =
    dom.querySelectorAll('button')
  for (const b of dom.querySelectorAll('button[title]'))
    b.setAttribute('aria-label', b.title)
  const [find, sub] = dom.querySelectorAll('input'),
    count = dom.querySelector('small')
  const active = (b) => b.getAttribute('aria-pressed') === 'true'
  function update() {
    const q = getSearchQuery(view.state)
    if (!q.search) {
      count.textContent = ''
      return
    }
    if (!q.valid) {
      count.textContent = 'Invalid'
      return
    }
    const c = q.getCursor(view.state),
      start = view.state.selection.main.from
    let i = 0,
      n = 0
    for (let m = c.next(); !m.done && n <= 10000; m = c.next()) {
      n++
      if (m.value.from <= start) i = n
    }
    count.textContent = n > 10000 ? '10k+' : i + ' / ' + n
  }
  function apply() {
    const q = new SearchQuery({
      search: find.value,
      replace: sub.value,
      caseSensitive: active(cs),
      wholeWord: active(word),
      regexp: active(regex),
      literal: !active(regex),
    })
    view.dispatch({ effects: setSearchQuery.of(q) })
    update()
  }
  function sync() {
    const q = getSearchQuery(view.state)
    find.value = q.search
    sub.value = q.replace
    cs.setAttribute('aria-pressed', q.caseSensitive)
    word.setAttribute('aria-pressed', q.wholeWord)
    regex.setAttribute('aria-pressed', q.regexp)
    update()
  }
  sync()
  find.oninput = sub.oninput = apply
  for (const b of [cs, word, regex])
    b.onclick = () => {
      b.setAttribute('aria-pressed', !active(b))
      apply()
      find.focus()
    }
  open.onclick = () => {
    const row = dom.lastChild
    row.hidden = !row.hidden
    open.textContent = row.hidden ? '›' : '⌄'
    open.setAttribute('aria-expanded', !row.hidden)
    ;(row.hidden ? find : sub).focus()
  }
  prev.onclick = () => findPrevious(view)
  next.onclick = () => findNext(view)
  close.onclick = () => closeSearchPanel(view)
  replace.onclick = () => replaceNext(view)
  all.onclick = () => replaceAll(view)
  dom.onkeydown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      close.onclick()
      view.focus()
    }
    if (e.key === 'Enter' && e.target.matches('input')) {
      e.preventDefault()
      e.stopPropagation()
      if (e.target === sub) replace.onclick()
      else (e.shiftKey ? prev : next).onclick()
    }
  }
  return {
    dom,
    top: true,
    update(u) {
      if (
        u.transactions.some((tr) =>
          tr.effects.some((e) => e.is(setSearchQuery)),
        )
      )
        sync()
      else if (u.docChanged || u.selectionSet) update()
    },
  }
}
export const compactSearch = Prec.highest(
  search({ top: true, createPanel: panel }),
)
