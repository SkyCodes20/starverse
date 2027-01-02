;(() => {
  const root = document.getElementById('revision'),
    store = window.reviewStore,
    $ = (s) => root.querySelector(s)
  const esc = (x) =>
    String(x ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
  const grades = ['Forgot', 'Struggled', 'Remembered', 'Mastered'],
    steps = [1, 3, 7, 14, 30]
  const fmt = (t) =>
    new Date(t).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  const options = (a, v) =>
    a
      .map(
        (x) =>
          '<option ' +
          (String(x) === String(v) ? 'selected' : '') +
          '>' +
          esc(x) +
          '</option>',
      )
      .join('')
  const due = (a) => {
    if (!a) return 0
    const d = new Date(a.at)
    d.setHours(0, 0, 0, 0)
    return d.setDate(d.getDate() + a.interval)
  }
  let pending = null,
    board = null,
    activeRoute = '',
    editor = null,
    lab = null
  function flush() {
    board?.finish()
    if (pending) pending()
  }
  function cleanup() {
    flush()
    board?.destroy()
    board = null
    lab?.remember();editor?.destroy()
    editor = null
    lab?.destroy()
    lab = null
    root.classList.remove('attempting')
  }
  window.addEventListener('pagehide', flush)
  window.addEventListener('hashchange', () => {
    if (activeRoute && location.hash !== activeRoute) cleanup()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) flush()
  })

  function show() {
    if (document.body.dataset.page !== 'revision') {
      cleanup()
      activeRoute = ''
      return
    }
    const data = window.starProgress?.()
    if (!data) return
    cleanup()
    activeRoute = location.hash
    const { problems, records, sheets } = data
    let s
    try {
      s = store.backup()
    } catch {
      root.innerHTML =
        '<p role="alert">Could not read revisions. Existing records were left untouched.</p>'
      return
    }
    const solved = Object.keys(problems)
      .map(Number)
      .filter((i) => records[i]?.solved)
    const topics = sheets.flatMap((b) => b.topics),
      recent = new Map()
    s.attempts.forEach((a) => {
      if (!recent.has(a.id)) recent.set(a.id, a)
    })
    const name = (i) => i + '. ' + esc(problems[i]?.name || 'Problem')
    const route = location.hash.split('/')[1],
      q = s.session
    const head = route
      ? '<a class="soft-link" href="#revision">‹ Back to Revision Center</a>'
      : ''
    function status(msg) {
      const e = $('.lab-status')||$('[role=status]')
      if (e) e.textContent = msg
    }
    if (route === 'setup') {
      root.innerHTML =
        head +
        '<div class="review-hero"><h2>Start revision<span>.</span></h2><p>Choose what you want to practise today.</p></div><form id="revision-setup"><label>Number of questions<select name="count">' +
        options([1, 2, 3, 4, 5], s.prefs.count) +
        '</select></label><label>Difficulty<select name="level">' +
        options(['All levels', 'Easy', 'Medium', 'Hard'], s.prefs.level) +
        '</select></label><label>Topic<select name="topic">' +
        options(
          ['All topics', ...new Set(topics.map((t) => t.name))],
          s.prefs.topic,
        ) +
        '</select></label><p role="status"></p><button class="solid">Begin revision</button></form>'
      $('#revision-setup').onsubmit = (e) => {
        e.preventDefault()
        const f = e.target.elements,
          prefs = {
            count: +f.count.value,
            level: f.level.value,
            topic: f.topic.value,
          }
        const pool = solved.filter(
          (id) =>
            (prefs.level === 'All levels' ||
              problems[id].level === prefs.level) &&
            (prefs.topic === 'All topics' ||
              topics.some((t) => t.name === prefs.topic && t.ids.includes(id))),
        )
        if (!pool.length) {
          status(
            'No solved problems match. Choose another topic or difficulty.',
          )
          return
        }
        const now = Date.now()
        const ranked = pool
          .map((id) => ({
            id,
            rank: due(recent.get(id)) <= now ? 0 : 1,
            random: Math.random(),
          }))
          .sort((a, b) => a.rank - b.rank || a.random - b.random)
        const ids = ranked.slice(0, prefs.count).map((x) => x.id)
        try {
          store.change((x) => {
            x.prefs = prefs
            x.session = { ids, cursor: 0, results: [] }
          })
          location.hash = 'revision/attempt'
        } catch {
          status('Could not save the session.')
        }
      }
      return
    }
    if (route === 'history') {
      root.innerHTML =
        head +
        '<div class="review-hero"><h2>Revision history<span>.</span></h2><p>Past attempts are kept separately from original solutions.</p></div><div id="review-list"></div><button class="outline" id="more-reviews">Show more</button>'
      let offset = 0
      function add() {
        for (const a of s.attempts.slice(offset, offset + 12))
          $('#review-list').insertAdjacentHTML(
            'beforeend',
            '<details><summary>' +
              name(a.id) +
              ' · ' +
              grades[a.grade] +
              ' · ' +
              fmt(a.at) +
              '</summary><pre>' +
              (Object.entries(a.codes || {})
                .filter((x) => x[1])
                .map(([lang, c]) => esc(lang) + '\n' + esc(c))
                .join('\n\n') || 'No code saved') +
              '</pre><p>' +
              esc(a.note) +
              '</p></details>',
          )
        offset += 12
        $('#more-reviews').hidden = offset >= s.attempts.length
      }
      add()
      $('#more-reviews').onclick = add
      if (!s.attempts.length)
        $('#review-list').textContent = 'No revision attempts yet.'
      return
    }
    if (route === 'attempt' && q && q.cursor < q.ids.length) {
      const id = q.ids[q.cursor],
        p = problems[id],
        draft = s.drafts[id],
        card = window.practiceCards?.[id]
      const examples = card
        ? card[1]
            .map(
              ([i, o, why], n) =>
                '<article><strong>Example ' +
                (n + 1) +
                '</strong><pre>Input   ' +
                esc(i) +
                '\nOutput  ' +
                esc(o) +
                '</pre>' +
                (why ? '<p>' + esc(why) + '</p>' : '') +
                '</article>',
            )
            .join('') +
          '<h3>Constraints</h3><ul>' +
          card[2].map((c) => '<li>' + esc(c) + '</li>').join('') +
          '</ul>'
        : esc(window.revisionExamples?.[id])
      root.classList.add('attempting')
      root.innerHTML =
        '<header class="rev-head"><strong>Question ' +
        (q.cursor + 1) +
        ' of ' +
        q.ids.length +
        '</strong><progress aria-label="Question position" max="' +
        q.ids.length +
        '" value="' +
        (q.cursor + 1) +
        '"></progress><button id="revision-skip" class="outline">Skip question</button><a class="outline" href="#revision">Exit session</a></header>' +
        '<div class="rev-question"><small>' +
        esc(p.level) +
        '</small><h2><a id="question-title" href="https://leetcode.com/problems/' +
        esc(p.slug) +
        '/" target="_blank" rel="noopener noreferrer">' +
        name(id) +
        ' ↗</a></h2>' +
        (q.ids.length < s.prefs.count
          ? '<p>Only ' +
            q.ids.length +
            (q.ids.length===1?' matching solved problem was available.</p>':' matching solved problems were available.</p>')
          : '') +
        '<p>' +
        esc(
          card?.[0] ||
            window.revisionQuestions?.[id] ||
            'Open the problem on LeetCode.',
        ) +
        '</p>' +
        examples +
        '<details><summary>Reveal original solution</summary><pre id="original-code"></pre></details></div>' +
        '<div class="code-panel"></div><textarea id="try-note" aria-label="Revision notes" maxlength="10000" placeholder="What did you remember?"></textarea>' +
        '<div id="revision-sketch"><div class="rev-ink-tools" id="rev-ink-tools"></div><div class="rev-canvas"><canvas id="rev-canvas" aria-label="Revision sketch"></canvas><span id="rev-hint">Draw here</span></div><div class="revision-focus"><button class="outline" id="rev-undo">Undo</button><button class="outline" id="rev-redo">Redo</button><button class="outline" id="rev-clear">Clear</button><button class="outline" id="rev-png">Save PNG</button></div></div>' +
        '<div class="rev-end"><small role="status">Original work stays unchanged.</small><button class="solid" id="finish-attempt">Finish attempt</button></div>' +
        '<dialog class="picker" id="rate"><h3>How did it go?</h3><div class="grades">' +
        grades
          .map(
            (g, k) =>
              '<button class="outline" data-grade="' +
              k +
              '">' +
              g +
              '</button>',
          )
          .join('') +
        '</div><button class="outline" id="keep-writing">Keep working</button></dialog>'
      const note = $('#try-note')
      let lines = draft?.lines || [],
        timeout
      note.value = draft?.note || ''
      const work = () => ({ ...editor.snapshot(), note: note.value, lines })
      studyClock.attach(0)
      lab = Workbench.shell(
        root,
        [$('.rev-question')],
        { Code: $('.code-panel'), Notes: note, Sketch: $('#revision-sketch') },
        $('.rev-end'),
      )
      $('#finish-attempt').onclick = () => $('#rate').showModal()
      $('#keep-writing').onclick = () => $('#rate').close()
      $('#question-title').focus({ preventScroll: true })
      window.scrollTo(0, 0)
      $('.read-pane').scrollTop = 0
      function saveDraft() {
        clearTimeout(timeout)
        pending = null
        try {
          store.change((x) => (x.drafts[id] = work()))
          status('Draft saved locally')
        } catch {
          status('Draft could not be saved. Copy your work before leaving.')
        }
      }
      note.oninput = () => {
        clearTimeout(timeout)
        pending = saveDraft
        timeout = setTimeout(saveDraft, 300)
      }
      editor = Workbench.editor(
        $('.code-panel'),
        draft || {},
        note.oninput,
        60000,id,
      )
      lab.reset('revision.'+id,!!root.dataset.last&&root.dataset.last!==String(id))
      root.dataset.last=id
      lab.resume()
      board = Ink.board({
        canvas: $('#rev-canvas'),
        bar: $('#rev-ink-tools'),
        hint: $('#rev-hint'),
        undo: $('#rev-undo'),
        redo: $('#rev-redo'),
        clear: $('#rev-clear'),
        png: $('#rev-png'),
        palette: ['--text', '--accent', '--sky', '--leaf'],
        filename: 'revision-' + id + '.png',
        save: (l) => {
          lines = l
          saveDraft()
        },
      })
      board.load(lines)
      const saved = Object.entries(
        Workbench.sources(studyStore.get(id)),
      ).filter(([, text]) => text)
      $('#original-code').textContent =
        saved.map(([lang, text]) => lang + '\n' + text).join('\n\n') ||
        'No original code saved.'
      let committing = false
      function next(grade) {
        if (committing) return
        committing = true
        board?.finish()
        try {
          store.change((x) => {
            const a = x.session
            if (!a || a.cursor !== q.cursor || a.ids[a.cursor] !== id)
              throw Error('Session changed')
            if (grade !== null) {
              const prior = steps.indexOf(recent.get(id)?.interval),
                interval =
                  grade < 2
                    ? steps[grade]
                    : steps[
                        Math.min(
                          4,
                          Math.max(2, prior + 1) + (grade === 3 ? 1 : 0),
                        )
                      ]
              x.attempts.unshift({
                ...work(),
                id,
                grade,
                interval,
                at: Date.now(),
                uid: memories.id(),
              })
              delete x.drafts[id]
            } else x.drafts[id] = work()
            a.cursor++
            a.results.push(grade)
          })
          clearTimeout(timeout)
          pending = null
          if ($('#rate').open) $('#rate').close()
          show()
        } catch {
          committing = false
          $('#rate').close()
          status('Could not save. Try again.')
        }
      }
      $('.grades').onclick = (e) => {
        const b = e.target.closest('[data-grade]')
        if (b) next(+b.dataset.grade)
      }
      $('#revision-skip').onclick = () => next(null)
      return
    }
    if (route === 'attempt' && q && q.cursor === q.ids.length) {
      const reviewed = q.results.filter((x) => x !== null).length
      root.innerHTML =
        head +
        '<div class="review-hero"><h2>Revision complete<span>.</span></h2><p>' +
        reviewed +
        ' reviewed · ' +
        (q.ids.length - reviewed) +
        ' skipped</p><div class="revision-focus"><a class="solid" href="#revision/setup">Start another session</a><a class="outline" href="#revision/history">View history</a></div></div>'
      return
    }
    root.innerHTML =
      '<div class="review-hero revision-welcome"><h2>Revision Center<span>.</span></h2><p>Revisit problems you have solved and practise recalling your approach.</p><p>' +
      solved.length +
      (solved.length===1?' solved problem':' solved problems') + ' available</p><div class="revision-focus">' +
      (q && q.cursor < q.ids.length
        ? '<a class="solid" href="#revision/attempt">Resume revision · ' +
          (q.cursor + 1) +
          ' / ' +
          q.ids.length +
          '</a><button class="outline" id="revision-restart">Start new revision</button>'
        : '<a class="solid" href="#revision/setup">Start Revision</a>') +
      '<a class="outline" href="#revision/history">History</a></div>' +
      (solved.length
        ? ''
        : '<p>Mark problems solved in DSA Journey or <a class="soft-link" href="#dsa/backups">import your progress</a> first.</p>') +
      '</div>'
    if ($('#revision-restart'))
      $('#revision-restart').onclick = async () => {
        if (await ask('Start a new revision?', 'Your current queue stays until you start another session. Saved drafts and attempts will remain.', 'Choose questions',q.cursor+1,q.ids.length))
          location.hash = 'revision/setup'
      }
  }
  window.renderRevision = show
})()
