import {compactSearch} from "./search.js"
import { basicSetup } from 'codemirror'
import { EditorView, keymap } from '@codemirror/view'
import { EditorState, Compartment } from '@codemirror/state'
import { indentWithTab } from '@codemirror/commands'
import { openSearchPanel } from '@codemirror/search'
import {
  HighlightStyle,
  syntaxHighlighting,
  StreamLanguage,
  indentUnit,
} from '@codemirror/language'
import { tags as t } from '@lezer/highlight'
const languages = {
  Java: () => import('@codemirror/lang-java').then((m) => m.java()),
  Python: () => import('@codemirror/lang-python').then((m) => m.python()),
  JavaScript: () =>
    import('@codemirror/lang-javascript').then((m) => m.javascript()),
  TypeScript: () =>
    import('@codemirror/lang-javascript').then((m) =>
      m.javascript({ typescript: true }),
    ),
  'C++': () => import('@codemirror/lang-cpp').then((m) => m.cpp()),
  Rust: () => import('@codemirror/lang-rust').then((m) => m.rust()),
  Go: () => import('@codemirror/lang-go').then((m) => m.go()),
  ...Object.fromEntries(
    Object.entries({ C: 'c', 'C#': 'csharp', Kotlin: 'kotlin' }).map(
      ([key, name]) => [
        key,
        () =>
          import('@codemirror/legacy-modes/mode/clike').then((m) =>
            StreamLanguage.define(m[name]),
          ),
      ],
    ),
  ),
}
const colors = syntaxHighlighting(
  HighlightStyle.define([
    {
      tag: [t.keyword, t.modifier, t.controlKeyword],
      color: 'var(--accent)',
      fontWeight: '600',
    },
    {
      tag: [t.string, t.regexp, t.special(t.string)],
      color: 'var(--syntax-string)',
    },
    { tag: [t.number, t.bool, t.null, t.atom], color: 'var(--syntax-number)' },
    {
      tag: [t.className, t.typeName, t.function(t.variableName)],
      color: 'var(--syntax-type)',
    },
    { tag: t.comment, color: 'var(--muted)', fontStyle: 'italic' },
  ]),
)
export function create(parent, source, lang, limit, change, error) {
  const language = new Compartment()
  const view = new EditorView({
    parent,
    doc: source,
    extensions: [
      compactSearch, basicSetup,
      colors,
      language.of([]),
      keymap.of([indentWithTab]),
      indentUnit.of('    '),
      EditorState.tabSize.of(4),
      EditorView.contentAttributes.of({
        'aria-label': lang + ' solution',
        spellcheck: 'false',
        autocorrect: 'off',
      }),
      EditorState.transactionFilter.of((tr) => {
        if (tr.docChanged && tr.newDoc.length > limit) {
          error('Character limit reached (' + limit + ').')
          return []
        }
        return tr
      }),
      EditorView.updateListener.of((u) => {
        if (u.docChanged) change(u.state.doc.toString())
      }),
    ],
  })
  let alive = true
  languages[lang]?.()
    .then((ext) => {
      if (alive) view.dispatch({ effects: language.reconfigure(ext) })
    })
    .catch(() => error('Highlighting unavailable. Editing still works.'))
  return {
    destroy() {
      alive = false
      view.destroy()
    },
    measure(){ view.requestMeasure() },
    find() {
      openSearchPanel(view)
    },
    fill(text) {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: text },
      })
      view.focus()
    },
  }
}
