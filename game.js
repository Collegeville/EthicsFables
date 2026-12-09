// EthicsFables: the classic ideas and decisions in the ethics of AI and professional work. Built on FablesCore, which does the page
// shell, daily pick, weekly ramp, Unlimited, sharing, streaks, Stats and Help. This file supplies
// the settings, how a question is drawn, how an answer is checked, and the "What the standards say"
// explanation with its sources.
//
// index.html plays puzzles/bank.js (reviewed questions only). preview.html plays
// puzzles/preview.js (drafts included) under its own saved data, so trying drafts never touches
// real results. Drafts are marked on screen.
(function () {
  'use strict';
  const PREVIEW = window.ETHICSFABLES_PREVIEW ?? null;
  const bank = PREVIEW ?? window.ETHICSFABLES_BANK;
  const TYPES = bank.types ?? {};
  const STYLES = bank.styles ?? {};

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
    node.append(...children.flat().filter((c) => c != null && c !== false));
    return node;
  }

  const typeName = (q) => TYPES[q.type]?.name ?? q.type;
  // A table or figure a passage describes: shown as a small table, and said in words too.
  const tableFor = (t) => el('figure', { class: 'ef-table' },
    el('div', { class: 'ef-table-scroll', tabindex: '0', role: 'region', 'aria-label': t.caption },
      el('table', {},
        el('caption', {}, t.caption),
        el('thead', {}, el('tr', {}, t.columns.map((c) => el('th', { scope: 'col' }, c)))),
        el('tbody', {}, t.rows.map((r) => el('tr', {}, r.map((v, i) => el(i ? 'td' : 'th', i ? {} : { scope: 'row' }, v))))))),
    el('figcaption', { class: 'ef-table-words' }, el('span', {}, 'In words: '), t.words));
  const badge = (q) => el('p', { class: 'ef-meta' },
    el('span', { class: 'ef-badge', 'aria-hidden': 'true' }, TYPES[q.type]?.badge ?? ''),
    el('span', {}, `${typeName(q)} · ${STYLES[q.style]?.name ?? q.style}`),
    q.review === 'draft' ? el('span', { class: 'ef-draft' }, 'Draft, not yet reviewed') : null);

  Fables.start({
    game: {
      id: PREVIEW ? 'ethicsfables-preview' : 'ethicsfables',
      name: 'EthicsFables',
      tagline: 'The ethics of AI and of professional work',
      icon: 'icons/icon.svg',
      color: '#155e75',
      colorDark: '#67e8f9',
      year: 2026,
      maxAttempts: 2,
      url: 'https://collegeville.github.io/EthicsFables/',
      feedbackUrl: 'https://github.com/Collegeville/EthicsFables/issues/new?title=Puzzle%20{id}%20({serial})',
      version: bank.version, // stamped by the publish; none when opened from disk
      conceptLabels: Object.fromEntries(Object.entries(TYPES).map(([id, t]) => [id, t.name])),
      levelLabels: Object.fromEntries(Object.values(STYLES).map((s) => [s.level, s.name])),
      help: `
        <h2>How to play</h2>
        <p>Each day brings three or four short questions on the ethics of AI and of professional
        work: fairness and bias, privacy and consent, accountability, being open about AI use,
        authorship and credit, AI and people's work, and research integrity. Tap the answer you
        think is best. You get two tries when there are four choices, one when there are fewer.</p>
        <p>Ethics rarely has one right answer, so the questions ask things that can be checked:
        what a named code or framework says, which principle an argument relies on, who is
        missing from a decision, or which harm was overlooked. Questions come in three styles: an
        <strong>assumption check</strong> states a common belief and asks what the standard
        actually says; a <strong>scene</strong> describes an everyday situation and asks for the
        most sensible response; and <strong>spot the flaw</strong> describes a plan, policy or
        claim and asks what it misses.</p>
        <p>After each question, <strong>What the standards say</strong> explains the answer in
        plain words and names its source, with a link. The moral often opens the debate rather
        than closing it.</p>
        ${PREVIEW ? '<p><strong>This is the preview.</strong> It plays every question, drafts included, and keeps its results apart from the real game.</p>' : ''}`,
      about: `
        <h2>Why these puzzles</h2>
        <p>AI now shapes decisions about people: who is hired, who gets a loan, what is written
        and who gets credit for it. The classic ideas of professional ethics still apply, and
        some new ones matter too. EthicsFables introduces them a few questions a day. It is for
        practice and fun, never for grading.</p>
        <h2>What you'll learn</h2>
        <ol>
          <li><strong>Fairness and bias:</strong> proxies, unequal error rates, and who the data left out.</li>
          <li><strong>Privacy and consent:</strong> data used beyond its purpose, re-identification, and confidentiality.</li>
          <li><strong>Accountability:</strong> who answers when an AI errs. "The tool did it" is never the answer.</li>
          <li><strong>Transparency and disclosure:</strong> when and how to say AI was used.</li>
          <li><strong>Authorship and credit:</strong> who earns credit, and who is answerable.</li>
          <li><strong>Work and people:</strong> the arguments about automation, jobs and skills.</li>
          <li><strong>Research integrity:</strong> honest research and fair treatment of the people studied.</li>
        </ol>
        <p>Every question traces to a named source, such as a professional code, a framework,
        an editors' policy, or a well-documented study. The scenarios are invented; no real
        person or organization is used as a bad example.</p>`,
    },

    bank,

    render(q, area, play) {
      const choices = el('ol', { class: 'ef-choices', 'aria-label': 'Choices' }, q.choices.map((text, i) => {
        const reveal = play.done && i === q.answer;
        const tried = play.answers.includes(i) && !reveal;
        return el('li', {}, el('button', {
          type: 'button',
          class: `ef-choice${tried ? ' tried' : ''}${reveal ? ' is-answer' : ''}`,
          disabled: play.done || play.answers.includes(i),
          'aria-label': `${'ABCD'[i]}: ${text}${tried && !reveal ? ', already tried' : ''}${reveal ? ', the best answer' : ''}`,
          onclick: () => play.submit(i),
        }, el('span', { class: 'ef-letter', 'aria-hidden': 'true' }, 'ABCD'[i]), el('span', {}, text)));
      }));
      area.append(
        badge(q),
        el('div', { class: `ef-card ef-${q.style}` }, el('p', { class: 'ef-lead' }, q.lead), el('p', { class: 'ef-prompt' }, q.prompt), q.table ? tableFor(q.table) : null),
        el('p', { class: 'ef-ask' }, q.ask),
        choices,
      );
    },

    check(q, answer) {
      return answer === q.answer ? { correct: true, mark: 'hit' } : { correct: false, mark: 'miss' };
    },

    conceptOf: (q) => q.type,

    // "What the standards say": the explanation and its named sources, after each question.
    resultNote(q, { screen }) {
      if (screen !== 'puzzle' || !q.researchShows) return [];
      return [el('section', { class: 'ef-shows', 'aria-label': 'What the standards say' },
        el('h3', {}, 'What the standards say'),
        el('p', {}, q.researchShows),
        q.note ? el('p', { class: 'ef-note' }, q.note) : null,
        el('ul', { class: 'ef-sources' }, q.sources.map((s) => el('li', {},
          el('span', {}, s.citation, ' '),
          el('a', { href: s.url, target: '_blank', rel: 'noopener' }, 'Read the source'),
          s.checked ? el('span', { class: 'ef-checked' }, ` (policy checked ${s.checked})`) : null))))];
    },
  });
})();
