/*
 * GATE Notes — site script.
 *
 * All the content comes from window.GATE_CONTENT, which scripts/build.py
 * generates from the markdown in content/. Routing is hash-based so the
 * site works both on GitHub Pages and when index.html is opened from disk.
 *
 *   #/                         home
 *   #/subjects                 topic list with filters
 *   #/notes/<subject>/<topic>  a note
 *   #/formulas[/<subject>]     formula sheets
 *   #/practice[/<subject>]     practice questions
 *   #/about
 */
(function () {
  'use strict';

  const DATA = window.GATE_CONTENT;
  const REPO = 'https://github.com/Aranya2801/ARANYA-GHOSH-GATE-NOTES';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // localStorage can throw (private mode, file:// in some browsers), so wrap it
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    }
  };

  if (!DATA) {
    document.body.innerHTML = '<p class="noscript">assets/js/content.js is missing. Run <code>python scripts/build.py</code>.</p>';
    return;
  }

  // ---------------------------------------------------------------- state

  const state = {
    bookmarks: new Set(store.get('gate_bookmarks', [])),
    done: new Set(store.get('gate_done', [])),
    recent: store.get('gate_recent', []),
    answers: store.get('gate_answers', {}),
    fontSize: store.get('gate_font', 16),
    paper: 'all',
    tag: 'all',
    current: null // { subject, topic }
  };

  const save = {
    bookmarks: () => store.set('gate_bookmarks', [...state.bookmarks]),
    done: () => store.set('gate_done', [...state.done]),
    recent: () => store.set('gate_recent', state.recent),
    answers: () => store.set('gate_answers', state.answers)
  };

  const subjects = DATA.subjects;
  const subjectById = new Map(subjects.map(s => [s.id, s]));
  const keyOf = (s, t) => s.id + '/' + t.slug;

  function findTopic(subjectId, slug) {
    const s = subjectById.get(subjectId);
    if (!s) return null;
    const t = s.topics.find(x => x.slug === slug);
    return t ? { subject: s, topic: t } : null;
  }

  function topicByTitle(subject, title) {
    return subject.topics.find(t => t.title === title);
  }

  // ---------------------------------------------------------------- markdown + math

  // marked would mangle LaTeX (underscores become <em>, \\ becomes \ ...),
  // so math is swapped out for placeholders first and put back afterwards.
  // Code is skipped so that a $ inside code isn't treated as math.
  function renderMarkdown(md) {
    const math = [];
    const parts = md.split(/(```[\s\S]*?```|`[^`\n]+`)/g);
    const protectedMd = parts.map((part, i) => {
      if (i % 2 === 1) return part; // code
      return part
        .replace(/\$\$([\s\S]+?)\$\$/g, (m) => { math.push(m); return 'MATHBLOCK' + (math.length - 1) + 'X'; })
        .replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (m, pre, body) => { math.push('$' + body + '$'); return pre + 'MATHBLOCK' + (math.length - 1) + 'X'; });
    }).join('');

    let html = window.marked.parse(protectedMd, { gfm: true, breaks: false });
    html = html.replace(/MATHBLOCK(\d+)X/g, (m, i) => esc(math[+i]));
    return html;
  }

  // GitHub-style alerts: "> [!TIP]" etc. become styled callouts
  function upgradeCallouts(root) {
    const labels = { NOTE: ['note', 'Note'], TIP: ['tip', 'Tip'], WARNING: ['warn', 'Watch out'], IMPORTANT: ['note', 'Important'], CAUTION: ['danger', 'Careful'] };
    $$('blockquote', root).forEach(bq => {
      const first = bq.firstElementChild;
      if (!first || first.tagName !== 'P') return;
      const m = first.innerHTML.match(/^\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]\s*(<br>)?\s*/);
      if (!m) return;
      const [cls, label] = labels[m[1]];
      first.innerHTML = first.innerHTML.slice(m[0].length);
      if (!first.innerHTML.trim()) first.remove();
      const div = document.createElement('div');
      div.className = 'callout ' + cls;
      div.innerHTML = '<div class="callout-label">' + label + '</div>' + bq.innerHTML;
      bq.replaceWith(div);
    });
  }

  function slugify(text) {
    return text.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  // MathJax loads async; anything rendered before it's ready gets queued
  const mathQueue = new Set();
  function typeset(el) {
    const mj = window.MathJax;
    if (mj && mj.typesetPromise && mj.startup && mj.startup.document) {
      if (mj.typesetClear) mj.typesetClear([el]);
      mj.typesetPromise([el]).catch(err => console.warn('MathJax:', err));
    } else {
      mathQueue.add(el);
    }
  }
  window.__onMathReady = function () {
    mathQueue.forEach(el => { if (document.body.contains(el)) typeset(el); });
    mathQueue.clear();
  };

  // ---------------------------------------------------------------- pages / routing

  function showPage(name) {
    $$('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
    $$('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.nav === name || (name === 'note' && a.dataset.nav === 'subjects')));
    $('#mobile-menu').classList.remove('open');
  }

  function route() {
    const hash = location.hash.replace(/^#\/?/, '');
    const [page, a, b] = hash.split('/').map(decodeURIComponent);

    // old links from the previous version of the site
    if (page === 'pyq') return go('#/practice');
    if (page === 'subjects' || page === 'notes' && !a) { renderSubjects(); showPage('subjects'); }
    else if (page === 'notes') { openNote(a, b); }
    else if (page === 'formulas') { renderFormulas(a); showPage('formulas'); }
    else if (page === 'practice') { renderPractice(a); showPage('practice'); }
    else if (page === 'handwritten') { renderHandwritten(a); showPage('handwritten'); }
    else if (page === 'papers') { renderPapers(); showPage('papers'); }
    else if (page === 'resources') { renderResources(); showPage('resources'); }
    else if (page === 'about') { renderAbout(); showPage('about'); }
    else { renderHome(); showPage('home'); }

    if (page !== 'notes') window.scrollTo(0, 0);
    updateProgress();
  }

  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  // ---------------------------------------------------------------- home

  function renderHome() {
    const topicCount = subjects.reduce((n, s) => n + s.topics.length, 0);
    const doneCount = state.done.size;
    $('#stats-strip').innerHTML = [
      [subjects.length, 'Subjects'],
      [topicCount, 'Topic notes'],
      [DATA.practice.length, 'Practice questions'],
      [subjects.filter(s => s.formulas).length, 'Formula sheets'],
      [doneCount + '<span>/' + topicCount + '</span>', 'Done by you']
    ].map(([n, label]) => '<div class="stat-block"><div class="stat-num">' + n + '</div><div class="stat-label">' + label + '</div></div>').join('');

    $('#home-subjects-grid').innerHTML = subjects.map(s => {
      const done = s.topics.filter(t => state.done.has(keyOf(s, t))).length;
      return '<a class="subject-card" style="--card-accent:' + s.accent + '" href="#/notes/' + s.id + '/' + s.topics[0].slug + '">' +
        '<div class="card-accent-bar"></div>' +
        '<div class="card-icon">' + esc(s.icon) + '</div>' +
        '<div class="card-title">' + esc(s.name) + '</div>' +
        '<div class="card-desc">' + esc(s.desc) + '</div>' +
        '<div class="card-topics">' +
          s.papers.map(p => '<span class="card-topic-tag">' + p + '</span>').join('') +
          '<span class="card-topic-tag">' + s.topics.length + ' topics</span>' +
          (done ? '<span class="card-topic-tag" style="color:var(--teal)">' + done + ' done</span>' : '') +
        '</div></a>';
    }).join('');

    const recent = state.recent.map(k => { const [s, t] = k.split('/'); return findTopic(s, t); }).filter(Boolean).slice(0, 3);
    $('#continue-section').hidden = recent.length === 0;
    $('#continue-grid').innerHTML = recent.map(({ subject, topic }) =>
      '<a class="subject-card" style="--card-accent:' + subject.accent + '" href="#/notes/' + subject.id + '/' + topic.slug + '">' +
      '<div class="card-accent-bar"></div>' +
      '<div class="card-title">' + esc(topic.title) + '</div>' +
      '<div class="card-desc">' + esc(subject.name) + ' · ' + esc(topic.time) + '</div></a>'
    ).join('');
  }

  // ---------------------------------------------------------------- subjects list

  function topicVisible(s, t, q) {
    if (state.paper !== 'all' && !t.papers.includes(state.paper)) return false;
    const key = keyOf(s, t);
    if (state.tag === 'bookmarked' && !state.bookmarks.has(key)) return false;
    if (state.tag === 'todo' && state.done.has(key)) return false;
    if (!['all', 'bookmarked', 'todo'].includes(state.tag) && !t.tags.includes(state.tag)) return false;
    if (q && !(t.title + ' ' + t.summary + ' ' + s.name).toLowerCase().includes(q)) return false;
    return true;
  }

  function renderSubjects() {
    const total = subjects.reduce((n, s) => n + s.topics.length, 0);
    $('#subjects-intro').textContent = subjects.length + ' subjects, ' + total + ' topics. Each note ends with a few quick-check questions. Tick a topic off with “Mark as done” and it’ll show up here.';

    const q = ($('#topic-filter').value || '').trim().toLowerCase();
    let shown = 0;
    const html = subjects.map(s => {
      const topics = s.topics.filter(t => topicVisible(s, t, q));
      shown += topics.length;
      if (!topics.length) return '';
      const done = s.topics.filter(t => state.done.has(keyOf(s, t))).length;
      return '<div class="subject-section expanded" style="--ssh-color:' + s.accent + '">' +
        '<div class="subject-section-hdr" data-toggle>' +
          '<div class="ssh-left"><div class="ssh-icon" style="color:' + s.accent + '">' + esc(s.icon) + '</div><div>' +
            '<div class="ssh-title">' + esc(s.name) + '</div>' +
            '<div class="ssh-sub">' + s.topics.length + ' topics · ' + s.papers.join(' + ') + '</div>' +
          '</div></div>' +
          '<div class="ssh-right"><span class="ssh-progress">' + done + '/' + s.topics.length + ' done</span><span class="ssh-chevron">▾</span></div>' +
        '</div>' +
        '<div class="topics-grid">' + topics.map(t => {
          const key = keyOf(s, t);
          return '<a class="topic-card' + (state.done.has(key) ? ' done' : '') + '" href="#/notes/' + s.id + '/' + t.slug + '">' +
            '<div class="tc-left">' +
              '<div class="tc-name">' + (state.bookmarks.has(key) ? '★ ' : '') + esc(t.title) + '</div>' +
              '<div class="tc-summary">' + esc(t.summary) + '</div>' +
              '<div class="tc-tags" style="margin-top:8px">' +
                t.papers.map(p => '<span class="paper-badge">' + p + '</span>').join('') +
                t.tags.map(tag => tagBadge(tag)).join('') +
              '</div>' +
            '</div>' +
            '<div class="tc-right">' + esc(t.time) + '</div></a>';
        }).join('') + '</div></div>';
    }).join('');

    $('#subjects-full-list').innerHTML = shown ? html : '<div class="empty-state">Nothing matches these filters.</div>';
  }

  function tagBadge(tag) {
    const names = { important: '★ Key', pyq: 'Asked often', formula: 'Numerical', conceptual: 'Conceptual' };
    const cls = tag === 'pyq' ? ' pyq' : tag === 'important' ? ' important' : '';
    return '<span class="tc-tag' + cls + '">' + (names[tag] || esc(tag)) + '</span>';
  }

  // ---------------------------------------------------------------- note viewer

  function openNote(subjectId, slug) {
    const found = findTopic(subjectId, slug);
    if (!found) {
      const s = subjectById.get(subjectId);
      if (s) return go('#/notes/' + s.id + '/' + s.topics[0].slug);
      return go('#/subjects');
    }
    const { subject, topic } = found;
    const key = keyOf(subject, topic);
    const sameNote = state.current && keyOf(state.current.subject, state.current.topic) === key;
    state.current = found;

    state.recent = [key, ...state.recent.filter(k => k !== key)].slice(0, 6);
    save.recent();

    showPage('note');
    document.title = topic.title + ' — GATE Notes';

    $('#bc-subject').innerHTML = '<a class="bc-link" href="#/subjects">' + esc(subject.name) + '</a> <span class="bc-sep">›</span> ' + esc(topic.title);
    $('#sidebar-subject-name').textContent = subject.name;
    $('#sidebar-topics').innerHTML = '<div class="sidebar-section-label">Topics</div>' + subject.topics.map(t =>
      '<a class="sidebar-item' + (t.slug === topic.slug ? ' active' : '') + '" href="#/notes/' + subject.id + '/' + t.slug + '">' +
      '<span class="done-dot' + (state.done.has(keyOf(subject, t)) ? ' on' : '') + '"></span>' + esc(t.title) + '</a>'
    ).join('');

    const content = $('#note-content');
    content.style.fontSize = state.fontSize + 'px';
    content.innerHTML = renderMarkdown(topic.body);
    upgradeCallouts(content);

    // put tags + summary under the title
    const h1 = $('h1', content);
    if (h1) {
      const meta = document.createElement('div');
      meta.innerHTML =
        '<p class="note-summary">' + esc(topic.summary) + '</p>' +
        '<div class="note-meta">' +
          topic.papers.map(p => '<span class="note-tag">GATE ' + p + '</span>').join('') +
          topic.tags.map(t => '<span class="note-tag">#' + esc(t) + '</span>').join('') +
          '<span class="note-tag">' + esc(topic.time) + '</span>' +
        '</div>';
      h1.after(...meta.childNodes);
    }

    // headings get ids so the sidebar can link to them
    const h2s = $$('h2', content);
    h2s.forEach(h => { h.id = slugify(h.textContent); });
    $('#sidebar-toc').innerHTML = h2s.length
      ? '<div class="sidebar-section-label">On this page</div>' + h2s.map(h => '<a href="#" data-scroll="' + h.id + '">' + esc(h.textContent) + '</a>').join('')
      : '';

    // links between notes are written relative to the markdown files; rewrite them
    $$('a[href]', content).forEach(a => {
      const href = a.getAttribute('href');
      const m = href.match(/^(?:\.\.\/([a-z]+)\/)?(?:\d+-)?([a-z0-9-]+)\.md$/);
      if (m) a.setAttribute('href', '#/notes/' + (m[1] || subject.id) + '/' + m[2]);
      else if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
    });

    const idx = subject.topics.indexOf(topic);
    const prev = subject.topics[idx - 1];
    const next = subject.topics[idx + 1];
    $('#note-footer').innerHTML =
      (prev ? '<a class="prev" href="#/notes/' + subject.id + '/' + prev.slug + '"><small>← Previous</small>' + esc(prev.title) + '</a>' : '') +
      (next ? '<a class="next" href="#/notes/' + subject.id + '/' + next.slug + '"><small>Next →</small>' + esc(next.title) + '</a>' : '') +
      '<a class="edit-link" style="max-width:none;flex-basis:100%" href="' + REPO + '/blob/main/' + topic.source + '" target="_blank" rel="noopener">Found a mistake? Edit this note on GitHub ↗</a>';

    syncNoteButtons();
    typeset(content);
    if (!sameNote) window.scrollTo(0, 0);
  }

  function syncNoteButtons() {
    if (!state.current) return;
    const key = keyOf(state.current.subject, state.current.topic);
    const b = $('#bookmark-btn');
    b.textContent = state.bookmarks.has(key) ? '★ Bookmarked' : '☆ Bookmark';
    b.classList.toggle('active', state.bookmarks.has(key));
    const d = $('#done-btn');
    d.textContent = state.done.has(key) ? '✓ Done' : 'Mark as done';
    d.classList.toggle('active', state.done.has(key));
  }

  function toggleIn(set, key, saver) {
    if (set.has(key)) set.delete(key); else set.add(key);
    saver();
  }

  // ---------------------------------------------------------------- formulas

  function renderFormulas(subjectId) {
    const withSheets = subjects.filter(s => s.formulas);
    const current = withSheets.find(s => s.id === subjectId) || withSheets[0];
    $('#formula-tabs').innerHTML = withSheets.map(s =>
      '<a class="filt-btn' + (s === current ? ' active' : '') + '" href="#/formulas/' + s.id + '">' + esc(s.name) + '</a>'
    ).join('');
    const el = $('#formula-content');
    el.innerHTML = renderMarkdown(current.formulas);
    typeset(el);
  }

  // ---------------------------------------------------------------- Anjali's handwritten notebooks

  const notebooks = DATA.handwritten || [];

  // Links inside a notebook are relative to its folder in the repo. Files are
  // served by Pages from the same path; folders only exist on GitHub.
  function fixRepoLinks(root, dir) {
    $$('a[href]', root).forEach(a => {
      const href = a.getAttribute('href');
      if (/^([a-z]+:|#|\/)/i.test(href)) return;
      a.href = href.endsWith('/') ? REPO + '/tree/main/' + dir + '/' + href : dir + '/' + href;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  function renderHandwritten(slug) {
    const nb = notebooks.find(n => n.slug === slug);
    const list = $('#hw-list');
    const view = $('#hw-content');
    if (!nb) {
      view.innerHTML = '';
      view.hidden = true;
      list.hidden = false;
      list.innerHTML = notebooks.map(n =>
        '<a class="hw-card" href="#/handwritten/' + encodeURIComponent(n.slug) + '">' +
        '<strong>' + esc(n.title) + '</strong>' +
        '<span>' + esc(n.subject) + ' · ' + esc(n.pages) + ' pages · ' + esc(n.papers.join(', ')) + '</span></a>'
      ).join('');
      return;
    }
    list.hidden = true;
    view.hidden = false;
    const base = nb.dir + '/' + nb.slug;
    const body = document.createElement('div');
    body.innerHTML = renderMarkdown(nb.body);
    fixRepoLinks(body, nb.dir);
    upgradeCallouts(body);
    view.innerHTML =
      '<p class="hw-links"><a href="#/handwritten">← All notebooks</a> · ' +
      '<a href="' + base + '.pdf" target="_blank" rel="noopener">PDF</a> · ' +
      '<a href="' + base + '.docx">Word</a> · ' +
      '<a href="' + REPO + '/tree/main/' + nb.dir + '/pages" target="_blank" rel="noopener">Page scans</a></p>';
    view.append(...body.childNodes);
    typeset(view);
  }

  // ---------------------------------------------------------------- past papers

  function renderPapers() {
    const el = $('#papers-content');
    if (el.childElementCount || !DATA.pyqs) return;
    el.innerHTML = renderMarkdown(DATA.pyqs.replace(/^# .*\n/, ''));
    $$('a[href^="http"]', el).forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  }

  // ---------------------------------------------------------------- resources

  function renderResources() {
    const el = $('#resources-content');
    if (el.childElementCount || !DATA.resources) return;
    el.innerHTML = renderMarkdown(DATA.resources.replace(/^# .*\n/, ''));
    $$('a[href^="http"]', el).forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  }

  // ---------------------------------------------------------------- practice

  function renderPractice(subjectId) {
    const filter = subjectById.has(subjectId) || subjectId === 'CS' || subjectId === 'DA' ? subjectId : 'all';
    const usable = subjects.filter(s => DATA.practice.some(q => q.subject === s.id));

    $('#practice-filter').innerHTML =
      '<a class="filt-btn' + (filter === 'all' ? ' active' : '') + '" href="#/practice">All</a>' +
      '<a class="filt-btn' + (filter === 'CS' ? ' active' : '') + '" href="#/practice/CS">CS</a>' +
      '<a class="filt-btn' + (filter === 'DA' ? ' active' : '') + '" href="#/practice/DA">DA</a>' +
      '<span class="sep"></span>' +
      usable.map(s => '<a class="filt-btn' + (filter === s.id ? ' active' : '') + '" href="#/practice/' + s.id + '">' + esc(s.name) + '</a>').join('');

    const qs = DATA.practice.filter(q =>
      filter === 'all' ? true : (filter === 'CS' || filter === 'DA') ? q.papers.includes(filter) : q.subject === filter);

    const list = $('#q-list');
    list.innerHTML = qs.map((q, i) => questionCard(q, i + 1)).join('');
    $$('.q-card', list).forEach(card => restoreAttempt(card));
    updateScore(qs);
    typeset(list);
  }

  function questionCard(q, n) {
    const s = subjectById.get(q.subject);
    const topic = topicByTitle(s, q.topic);
    const topicLink = topic ? '#/notes/' + s.id + '/' + topic.slug : '#/subjects';
    const body = q.type === 'NAT'
      ? '<div class="q-nat"><input type="text" inputmode="decimal" placeholder="Your answer" aria-label="Numerical answer"></div>'
      : '<div class="q-options">' + q.options.map(o =>
          '<button type="button" class="q-option" data-key="' + o.key + '"><span class="key">(' + o.key + ')</span><span>' + renderInline(o.text) + '</span></button>'
        ).join('') + '</div>';
    return '<div class="q-card" data-id="' + q.id + '">' +
      '<div class="q-meta"><span class="q-type">' + q.type + '</span>' +
        '<span class="q-type" style="color:var(--text3)">Q' + n + '</span>' +
        '<a class="q-topic" href="' + topicLink + '">' + esc(s.name) + ' · ' + esc(q.topic) + '</a>' +
        '<span class="q-marks">' + q.marks + ' mark' + (q.marks > 1 ? 's' : '') + '</span></div>' +
      '<div class="q-stem markdown-body">' + renderMarkdown(q.stem) + '</div>' +
      (q.type === 'MSQ' ? '<p style="font-size:.78rem;color:var(--text3);margin-bottom:4px">One or more options may be correct.</p>' : '') +
      body +
      '<div class="q-actions">' +
        '<button type="button" class="toolbar-btn" data-check>Check</button>' +
        '<button type="button" class="toolbar-btn" data-reveal>Show solution</button>' +
        '<span class="q-verdict"></span>' +
      '</div>' +
      '<div class="q-solution" hidden><div class="label">Answer: ' + esc(q.answerText) + '</div>' + renderMarkdown(q.solution) + '</div>' +
    '</div>';
  }

  // options are one-liners; drop the wrapping <p> marked adds
  function renderInline(text) {
    return renderMarkdown(text).replace(/^<p>|<\/p>\n?$/g, '');
  }

  function questionById(id) {
    return DATA.practice.find(q => q.id === id);
  }

  function gradeNat(q, raw) {
    const x = parseFloat(String(raw).replace(/,/g, ''));
    if (Number.isNaN(x)) return null;
    const [lo, hi] = q.answer;
    if (lo !== hi) return x >= lo - 1e-9 && x <= hi + 1e-9;
    const decimals = (q.answerText.split('.')[1] || '').length;
    if (!decimals) return Math.abs(x - lo) < 1e-9;
    const tol = Math.max(0.5 * Math.pow(10, -decimals), 0.005);
    return Math.abs(x - lo) <= tol + 1e-9;
  }

  function checkCard(card) {
    const q = questionById(card.dataset.id);
    let given, correct;
    if (q.type === 'NAT') {
      given = $('input', card).value.trim();
      if (!given) return;
      correct = gradeNat(q, given);
      if (correct === null) { setVerdict(card, 'Enter a number', false); return; }
    } else {
      given = $$('.q-option.selected', card).map(b => b.dataset.key).sort();
      if (!given.length) return;
      correct = given.join(',') === [...q.answer].sort().join(',');
    }
    state.answers[q.id] = { given, correct };
    save.answers();
    showResult(card, q, correct);
    updateScore();
  }

  function showResult(card, q, correct) {
    card.classList.toggle('correct', correct);
    card.classList.toggle('wrong', !correct);
    setVerdict(card, correct ? 'Correct' : 'Not quite — answer is ' + q.answerText, correct);
    if (q.type !== 'NAT') {
      $$('.q-option', card).forEach(b => {
        b.classList.toggle('is-answer', q.answer.includes(b.dataset.key));
        b.classList.toggle('is-wrong', b.classList.contains('selected') && !q.answer.includes(b.dataset.key));
      });
    }
  }

  function setVerdict(card, text, ok) {
    const v = $('.q-verdict', card);
    v.textContent = text;
    v.className = 'q-verdict ' + (ok ? 'ok' : 'bad');
  }

  function restoreAttempt(card) {
    const q = questionById(card.dataset.id);
    const a = state.answers[q.id];
    if (!a) return;
    if (q.type === 'NAT') $('input', card).value = a.given;
    else $$('.q-option', card).forEach(b => b.classList.toggle('selected', a.given.includes(b.dataset.key)));
    showResult(card, q, a.correct);
  }

  function updateScore() {
    const ids = $$('#q-list .q-card').map(c => c.dataset.id);
    const tried = ids.filter(id => state.answers[id]);
    const right = tried.filter(id => state.answers[id].correct);
    $('#practice-score').innerHTML = ids.length
      ? '<b>' + right.length + '</b> correct of ' + tried.length + ' attempted · ' + ids.length + ' shown' +
        (tried.length ? ' · <a href="#" id="reset-answers" style="color:var(--text3)">reset</a>' : '')
      : '';
  }

  // ---------------------------------------------------------------- about

  const CERTS = [
    ['goclasses-certificate', 'GO Classes certificate'],
    ['unacademy-certificate', 'Unacademy certificate'],
    ['madeeasy-certificate', 'MADE EASY certificate'],
    ['gfg-certificate', 'GeeksforGeeks certificate'],
    ['gatewallah-certificate', 'GATE Wallah certificate'],
    ['pw-air3-da', 'PW — AIR 3, DA'],
    ['pw-air147-cs', 'PW — AIR 147, CS'],
    ['goclasses-air3-da', 'GO Classes — AIR 3, DA'],
    ['goclasses-air147-cs', 'GO Classes — AIR 147, CS'],
    ['unacademy-rank-3-da', 'Unacademy — Rank 3, DA'],
    ['unacademy-rank-147-cs', 'Unacademy — Rank 147, CS'],
    ['unacademy-air3-toppers', 'Unacademy toppers post']
  ];

  function renderAbout() {
    const grid = $('#achievements-grid');
    if (grid.childElementCount) return;
    grid.innerHTML = CERTS.map(([file, label]) =>
      '<a href="achievements/certificates/' + file + '.jpg" target="_blank" rel="noopener">' +
      '<img src="achievements/certificates/' + file + '.jpg" alt="' + esc(label) + '" loading="lazy"><span>' + esc(label) + '</span></a>'
    ).join('');
  }

  // ---------------------------------------------------------------- search

  const searchIndex = [];
  subjects.forEach(s => s.topics.forEach(t => {
    const plain = t.body
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/[#>*_`|\\$-]/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    searchIndex.push({ subject: s, topic: t, title: t.title.toLowerCase(), text: plain, lower: plain.toLowerCase() });
  }));

  function runSearch(query) {
    const out = $('#search-results');
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      out.innerHTML = '<div class="search-empty">Searches the full text of all ' + searchIndex.length + ' notes.</div>';
      return;
    }
    const hits = searchIndex.map(entry => {
      let score = 0;
      for (const term of terms) {
        const inTitle = entry.title.includes(term);
        const inBody = entry.lower.includes(term);
        if (!inTitle && !inBody) return null;
        score += (inTitle ? 10 : 0) + Math.min(5, entry.lower.split(term).length - 1);
      }
      return { entry, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12);

    if (!hits.length) {
      out.innerHTML = '<div class="search-empty">Nothing found.</div>';
      return;
    }
    out.innerHTML = hits.map(({ entry }, i) => {
      const pos = entry.lower.indexOf(terms[0]);
      const start = Math.max(0, pos - 50);
      let snippet = esc(entry.text.slice(start, start + 140));
      terms.forEach(term => {
        snippet = snippet.replace(new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
      });
      return '<a class="search-result-item' + (i === 0 ? ' selected' : '') + '" href="#/notes/' + entry.subject.id + '/' + entry.topic.slug + '">' +
        '<div class="sri-icon">' + esc(entry.subject.icon) + '</div>' +
        '<div><div class="sri-name">' + esc(entry.topic.title) + '</div>' +
        '<div class="sri-sub">' + esc(entry.subject.name) + (pos >= 0 ? ' · …' + snippet + '…' : '') + '</div></div></a>';
    }).join('');
  }

  function openSearch() {
    $('#search-overlay').classList.add('open');
    const input = $('#search-input');
    input.value = '';
    runSearch('');
    setTimeout(() => input.focus(), 30);
  }
  function closeSearch() {
    $('#search-overlay').classList.remove('open');
  }

  // ---------------------------------------------------------------- reading progress

  function updateProgress() {
    let pct = 0;
    if ($('#page-note').classList.contains('active')) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      pct = max > 0 ? Math.min(100, Math.round(window.scrollY / max * 100)) : 100;
    }
    $('#progress-bar').style.width = pct + '%';
    $('#read-progress-fill').style.width = pct + '%';
    $('#read-progress-label').textContent = pct + '%';
  }

  // ---------------------------------------------------------------- study timer

  const timer = {
    focus: 25 * 60, short: 5 * 60, long: 15 * 60,
    mode: 'focus', left: 25 * 60, handle: null, streak: 0
  };

  function todayKey() { return 'gate_pomodoro_' + new Date().toISOString().slice(0, 10); }

  function drawTimer() {
    const m = String(Math.floor(timer.left / 60)).padStart(2, '0');
    const s = String(timer.left % 60).padStart(2, '0');
    $('#timer-display').textContent = m + ':' + s;
    $('#timer-mode').textContent = timer.mode === 'focus' ? 'Focus' : timer.mode === 'short' ? 'Short break' : 'Long break';
    const n = store.get(todayKey(), 0);
    $('#timer-count').textContent = n + ' focus session' + (n === 1 ? '' : 's') + ' today';
    $('#timer-start').textContent = timer.handle ? 'Pause' : (timer.left === timer[timer.mode] ? 'Start' : 'Resume');
  }

  function tick() {
    timer.left -= 1;
    if (timer.left <= 0) {
      clearInterval(timer.handle);
      timer.handle = null;
      if (timer.mode === 'focus') {
        store.set(todayKey(), store.get(todayKey(), 0) + 1);
        timer.streak += 1;
        timer.mode = timer.streak % 4 === 0 ? 'long' : 'short';
      } else {
        timer.mode = 'focus';
      }
      timer.left = timer[timer.mode];
      try { document.title = '⏰ ' + (timer.mode === 'focus' ? 'Back to work' : 'Break time') + ' — GATE Notes'; } catch (e) { /* ignore */ }
    }
    drawTimer();
  }

  // ---------------------------------------------------------------- events

  function bindEvents() {
    window.addEventListener('hashchange', route);
    window.addEventListener('scroll', updateProgress, { passive: true });

    $('#theme-btn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('gate_theme', next); } catch (e) { /* ignore */ }
      $('#theme-btn').textContent = next === 'dark' ? '☀' : '☾';
    });
    $('#theme-btn').textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀' : '☾';

    $('#hamburger').addEventListener('click', () => $('#mobile-menu').classList.toggle('open'));

    // search
    $('#search-trigger').addEventListener('click', openSearch);
    $('#search-close').addEventListener('click', closeSearch);
    $('#search-overlay').addEventListener('click', e => { if (e.target.id === 'search-overlay') closeSearch(); });
    $('#search-input').addEventListener('input', e => runSearch(e.target.value));
    $('#search-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const first = $('#search-results a');
        if (first) { location.hash = first.getAttribute('href'); closeSearch(); }
      }
    });
    $('#search-results').addEventListener('click', e => { if (e.target.closest('a')) closeSearch(); });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      else if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
      else if (e.key === 'Escape') closeSearch();
    });

    // subjects page filters
    $('#topic-filter').addEventListener('input', renderSubjects);
    $('#paper-filter').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.paper) {
        state.paper = b.dataset.paper;
        $$('[data-paper]').forEach(x => x.classList.toggle('active', x === b));
      } else {
        state.tag = b.dataset.tag;
        $$('[data-tag]').forEach(x => x.classList.toggle('active', x === b));
      }
      renderSubjects();
    });
    $('#subjects-full-list').addEventListener('click', e => {
      const hdr = e.target.closest('[data-toggle]');
      if (hdr) hdr.parentElement.classList.toggle('expanded');
    });

    // note toolbar
    $('#bookmark-btn').addEventListener('click', () => {
      if (!state.current) return;
      toggleIn(state.bookmarks, keyOf(state.current.subject, state.current.topic), save.bookmarks);
      syncNoteButtons();
    });
    $('#done-btn').addEventListener('click', () => {
      if (!state.current) return;
      const { subject, topic } = state.current;
      toggleIn(state.done, keyOf(subject, topic), save.done);
      syncNoteButtons();
      const dot = $('#sidebar-topics .sidebar-item.active .done-dot');
      if (dot) dot.classList.toggle('on', state.done.has(keyOf(subject, topic)));
    });
    $('#print-btn').addEventListener('click', () => window.print());
    $('#font-up').addEventListener('click', () => setFont(state.fontSize + 1));
    $('#font-down').addEventListener('click', () => setFont(state.fontSize - 1));
    $('#sidebar-toc').addEventListener('click', e => {
      const a = e.target.closest('[data-scroll]');
      if (!a) return;
      e.preventDefault();
      const target = document.getElementById(a.dataset.scroll);
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });

    // practice
    $('#q-list').addEventListener('click', e => {
      const card = e.target.closest('.q-card');
      if (!card) return;
      const q = questionById(card.dataset.id);
      const opt = e.target.closest('.q-option');
      if (opt) {
        if (q.type === 'MCQ') $$('.q-option', card).forEach(b => b.classList.toggle('selected', b === opt));
        else opt.classList.toggle('selected');
        return;
      }
      if (e.target.closest('[data-check]')) checkCard(card);
      if (e.target.closest('[data-reveal]')) {
        const sol = $('.q-solution', card);
        sol.hidden = !sol.hidden;
        e.target.closest('[data-reveal]').textContent = sol.hidden ? 'Show solution' : 'Hide solution';
      }
    });
    $('#q-list').addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.matches('.q-nat input')) checkCard(e.target.closest('.q-card'));
    });
    $('#practice-score').addEventListener('click', e => {
      if (e.target.id !== 'reset-answers') return;
      e.preventDefault();
      $$('#q-list .q-card').forEach(c => delete state.answers[c.dataset.id]);
      save.answers();
      route();
    });

    // timer
    $('#timer-fab').addEventListener('click', () => {
      $('#timer-widget').classList.add('visible');
      $('#timer-fab').style.display = 'none';
    });
    $('#timer-close').addEventListener('click', () => {
      $('#timer-widget').classList.remove('visible');
      $('#timer-fab').style.display = '';
    });
    $('#timer-start').addEventListener('click', () => {
      if (timer.handle) { clearInterval(timer.handle); timer.handle = null; }
      else timer.handle = setInterval(tick, 1000);
      drawTimer();
    });
    $('#timer-reset').addEventListener('click', () => {
      clearInterval(timer.handle);
      timer.handle = null;
      timer.mode = 'focus';
      timer.left = timer.focus;
      drawTimer();
    });
  }

  function setFont(px) {
    state.fontSize = Math.max(13, Math.min(22, px));
    store.set('gate_font', state.fontSize);
    $('#note-content').style.fontSize = state.fontSize + 'px';
  }

  bindEvents();
  drawTimer();
  route();
})();
