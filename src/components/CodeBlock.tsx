// A deliberately tiny highlighter: comments, strings, numbers, keywords and
// property keys. Renders React spans (no innerHTML), good enough for samples.

type Tok = { t: string; c?: string }

const KEYWORDS = new Set([
  'import', 'from', 'const', 'await', 'async', 'export', 'return', 'true', 'false', 'null',
  'def', 'print', 'with', 'as', 'let', 'new', 'if', 'else', 'for', 'in',
])

const RE = /(\/\/[^\n]*|#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d[\d_.]*(?:ms|s|h|d|KB|MB)?\b)|(\[[a-z_.]+\])|([A-Za-z_][\w-]*)/g

function tokenize(code: string, lang: string): Tok[] {
  const out: Tok[] = []
  let last = 0
  for (const m of code.matchAll(RE)) {
    const i = m.index ?? 0
    if (i > last) out.push({ t: code.slice(last, i) })
    const [full, comment, str, num, section, word] = m
    if (comment !== undefined) {
      // `#` is only a comment in toml/python/shell; in JSON/TS it is text.
      if (comment.startsWith('#') && !['toml', 'py', 'sh', 'http'].includes(lang)) out.push({ t: full })
      else out.push({ t: full, c: 'tok-c' })
    } else if (str !== undefined) {
      const isKey = lang === 'json' && code.slice(i + full.length).trimStart().startsWith(':')
      out.push({ t: full, c: isKey ? 'tok-p' : 'tok-s' })
    } else if (num !== undefined) out.push({ t: full, c: 'tok-n' })
    else if (section !== undefined) out.push({ t: full, c: 'tok-k' })
    else if (word !== undefined) {
      const isTomlKey = lang === 'toml' && /^\s*=/.test(code.slice(i + full.length))
      out.push({ t: full, c: KEYWORDS.has(word) ? 'tok-k' : isTomlKey ? 'tok-p' : undefined })
    }
    last = i + full.length
  }
  if (last < code.length) out.push({ t: code.slice(last) })
  return out
}

export function CodeBlock({ code, lang = 'ts', title, wrap = false }: { code: string; lang?: string; title?: string; wrap?: boolean }) {
  const toks = tokenize(code.trim(), lang)
  return (
    <div>
      {title && (
        <div className="code__title">
          <span>{title}</span>
          <span>{lang}</span>
        </div>
      )}
      <pre className={`code${wrap ? ' code--wrap' : ''}`}>
        <code>
          {toks.map((k, i) =>
            k.c ? (
              <span key={i} className={k.c}>
                {k.t}
              </span>
            ) : (
              k.t
            ),
          )}
        </code>
      </pre>
    </div>
  )
}
